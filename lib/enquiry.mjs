import fs from "node:fs/promises";
import path from "node:path";
import lockfile from "proper-lockfile";

const SAVE_FAILED =
  "Something went wrong. Please try again or call us directly.";
const response = (status, body, extra = {}) =>
  Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...extra },
  });
const text = (input, key, max) =>
  ["string", "number"].includes(typeof input[key])
    ? Array.from(String(input[key]).trim()).slice(0, max).join("")
    : "";
const cell = (value) => (/^[=+\-@\t\r]/.test(value) ? "'" + value : value);
const csvRow = (values) =>
  values
    .map((value) =>
      /[,"\r\n\t ]/.test(value)
        ? '"' + value.replaceAll('"', '""') + '"'
        : value,
    )
    .join(",") + "\n";

export function configuration() {
  return {
    csvPath: path.resolve(
      /* turbopackIgnore: true */ process.env.LEADS_CSV_PATH ||
        "./private/leads.csv",
    ),
    sheetsUrl: process.env.SHEETS_URL || "",
    sheetsToken: process.env.SHEETS_TOKEN || "",
    timezone: process.env.LEADS_TIMEZONE || "Asia/Kolkata",
  };
}

export async function saveCsv(lead, config) {
  await fs.mkdir(path.dirname(config.csvPath), {
    recursive: true,
    mode: 0o750,
  });
  const file = await fs.open(config.csvPath, "a", 0o600);
  await file.close();
  const release = await lockfile.lock(config.csvPath, {
    realpath: false,
    retries: { retries: 20, minTimeout: 20, maxTimeout: 200 },
  });
  try {
    const { size } = await fs.stat(config.csvPath);
    await fs.appendFile(
      config.csvPath,
      (size ? "" : "\uFEFF" + csvRow(Object.keys(lead))) +
        csvRow(Object.values(lead)),
      "utf8",
    );
  } finally {
    await release();
  }
}

export async function saveSheets(lead, config) {
  if (!config.sheetsUrl || !config.sheetsToken)
    throw new Error("Sheets configuration missing");
  let url = config.sheetsUrl;
  let method = "POST";
  let body = JSON.stringify({
    token: config.sheetsToken,
    headers: Object.keys(lead),
    values: Object.values(lead),
  });
  const signal = AbortSignal.timeout(12000);
  for (let redirects = 0; redirects <= 3; redirects++) {
    const reply = await fetch(url, {
      method,
      body,
      headers: body ? { "Content-Type": "application/json" } : {},
      redirect: "manual",
      signal,
    });
    if ([301, 302, 303, 307, 308].includes(reply.status)) {
      const location = reply.headers.get("location");
      await reply.body?.cancel();
      if (!location || redirects === 3)
        throw new Error("Sheets redirect failed");
      url = new URL(location, url).href;
      if ([301, 302, 303].includes(reply.status)) {
        method = "GET";
        body = undefined;
      }
      continue;
    }
    const result = await reply.json();
    if (reply.status !== 200 || !result.ok)
      throw new Error("Sheets save failed");
    return;
  }
}

function timestamp(timezone) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: timezone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(new Date())
      .map((p) => [p.type, p.value]),
  );
  return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}:${parts.second}`;
}

async function readInput(request) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("Empty body");
  const chunks = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 20000) {
      await reader.cancel();
      throw new Error("Request too large");
    }
    chunks.push(Buffer.from(value));
  }
  const input = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  if (!input || typeof input !== "object") throw new Error("Invalid JSON");
  return input;
}

// Dependencies injectable for tests: never send test leads to the live Sheet.
export async function handleEnquiry(request, options = {}) {
  if (request.method !== "POST")
    return response(
      405,
      { ok: false, error: "Method not allowed." },
      { Allow: "POST" },
    );
  let input;
  try {
    input = await readInput(request);
  } catch {
    return response(400, { ok: false, error: SAVE_FAILED });
  }
  if (text(input, "website", 100)) return response(200, { ok: true });
  const name = text(input, "name", 60),
    email = text(input, "email", 100),
    phone = text(input, "phone", 16);
  const digits = phone.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
  const errors = {};
  if (!name) errors.name = "Please enter your name.";
  else if (Array.from(name).length < 2 || !/^\p{L}[\p{L}\s.'-]*$/u.test(name))
    errors.name = "Enter a valid name (letters only).";
  if (!email) errors.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u.test(email))
    errors.email = "Enter a valid email address.";
  if (!phone) errors.phone = "Please enter your phone number.";
  else if (!/^[\d\s+()-]+$/.test(phone) || !/^[6-9]\d{9}$/.test(digits))
    errors.phone = "Enter a valid 10-digit mobile number.";
  if (input.consent !== true)
    errors.consent = "Please tick the box to allow us to contact you.";
  if (Object.keys(errors).length)
    return response(422, {
      ok: false,
      error: Object.values(errors)[0],
      errors,
    });

  const config = options.config || configuration();
  const lead = {
    "Date & Time": timestamp(config.timezone),
    Form: text(input, "form", 20) === "contact" ? "Contact Form" : "Enquiry Popup",
    Name: name,
    Phone: digits,
    Email: email,
    Message: text(input, "message", 2000),
    Project: text(input, "project", 100),
    Page: text(input, "page", 200),
    "UTM Source": text(input, "utm_source", 200),
    "UTM Medium": text(input, "utm_medium", 200),
    "UTM Campaign": text(input, "utm_campaign", 200),
    "UTM Term": text(input, "utm_term", 200),
    "UTM Content": text(input, "utm_content", 200),
    Consent: "Yes - Email/SMS/WhatsApp/Call, overrides DND/NDNC",
  };
  for (const key of Object.keys(lead)) lead[key] = cell(lead[key]);
  let saved = false;
  for (const [label, save] of [
    ["CSV", options.saveCsv || saveCsv],
    ["Sheets", options.saveSheets || saveSheets],
  ]) {
    try {
      await save(lead, config);
      saved = true;
    } catch {
      (options.log || console.error)(`[enquiry] ${label} save failed`);
    }
  }
  return saved
    ? response(200, { ok: true })
    : response(500, { ok: false, error: SAVE_FAILED });
}
