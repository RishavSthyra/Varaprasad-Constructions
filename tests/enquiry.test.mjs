import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import { handleEnquiry, saveCsv, saveSheets } from "../lib/enquiry.mjs";

const lead = {
  name: "Test Visitor",
  email: "visitor@example.com",
  phone: "+91 9876543210",
  consent: true,
  form: "contact",
};
const request = (data, method = "POST") =>
  new Request("http://localhost/api/enquiry.php", {
    method,
    ...(method === "POST" ? { body: JSON.stringify(data) } : {}),
  });
const defaults = {
  config: { timezone: "Asia/Kolkata" },
  saveCsv: async () => {},
  saveSheets: async () => {},
  log: () => {},
};

test("POST only, invalid JSON and bounded request body", async () => {
  const res = await handleEnquiry(request(null, "GET"), defaults);
  assert.equal(res.status, 405);
  assert.equal(res.headers.get("allow"), "POST");
  for (const body of [
    "{",
    "null",
    "1",
    '"text"',
    JSON.stringify({ message: "x".repeat(21000) }),
  ]) {
    assert.equal(
      (
        await handleEnquiry(
          new Request("http://localhost", { method: "POST", body }),
          defaults,
        )
      ).status,
      400,
    );
  }
});
test("same required fields, phone/name/email rules and consent", async () => {
  const empty = await (await handleEnquiry(request({}), defaults)).json();
  assert.deepEqual(Object.keys(empty.errors), [
    "name",
    "email",
    "phone",
    "consent",
  ]);
  for (const invalid of [
    { name: "1 Person" },
    { name: "A" },
    { email: "bad@" },
    { phone: "1234567890" },
    { consent: "true" },
  ]) {
    assert.equal(
      (await handleEnquiry(request({ ...lead, ...invalid }), defaults)).status,
      422,
    );
  }
  for (const phone of ["9876543210", "09876543210", "+91 9876543210"]) {
    let stored;
    const res = await handleEnquiry(request({ ...lead, phone }), {
      ...defaults,
      saveCsv: async (row) => {
        stored = row;
      },
    });
    assert.equal(res.status, 200);
    assert.equal(stored.Phone, "9876543210");
    assert.equal(stored.Form, "Contact Form");
    assert.equal(Object.keys(stored).length, 14);
  }
});
test("honeypot returns success without any storage calls", async () => {
  let calls = 0;
  const res = await handleEnquiry(request({ website: "spam" }), {
    ...defaults,
    saveCsv: async () => calls++,
    saveSheets: async () => calls++,
  });
  assert.equal(res.status, 200);
  assert.equal(calls, 0);
});
test("both saves attempted, success if either works, failure if both fail", async () => {
  for (const [csv, sheets, status] of [
    [true, true, 200],
    [true, false, 200],
    [false, true, 200],
    [false, false, 500],
  ]) {
    const calls = [];
    const res = await handleEnquiry(request(lead), {
      ...defaults,
      saveCsv: async () => {
        calls.push("csv");
        if (!csv) throw new Error();
      },
      saveSheets: async () => {
        calls.push("sheets");
        if (!sheets) throw new Error();
      },
    });
    assert.equal(res.status, status);
    assert.deepEqual(calls, ["csv", "sheets"]);
    assert.equal(res.headers.get("cache-control"), "no-store");
  }
});
test("Unicode names, truncation, UTM retention and formula protection", async () => {
  let stored;
  const res = await handleEnquiry(
    request({
      ...lead,
      name: "José",
      message: "=SUM(A1)",
      project: "p".repeat(110),
      utm_source: "@campaign",
      utm_campaign: "launch",
    }),
    {
      ...defaults,
      saveCsv: async (row) => {
        stored = row;
      },
    },
  );
  assert.equal(res.status, 200);
  assert.equal(stored.Name, "José");
  assert.equal(stored.Message, "'=SUM(A1)");
  assert.equal(stored.Project.length, 100);
  assert.equal(stored["UTM Source"], "'@campaign");
  assert.equal(stored["UTM Campaign"], "launch");
});
test("CSV preserves BOM, header, quoting and concurrent leads", async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "vp-csv-test-"));
  const csvPath = path.join(dir, "leads.csv");
  try {
    await Promise.all(
      Array.from({ length: 12 }, (_, i) =>
        saveCsv(
          { Name: `Visitor ${i}`, Message: 'Hello, "world"' },
          { csvPath },
        ),
      ),
    );
    const csv = await fs.readFile(csvPath, "utf8");
    assert.ok(csv.startsWith("\uFEFFName,Message\n"));
    assert.equal(csv.match(/Name,Message/g).length, 1);
    assert.equal(csv.trim().split("\n").length, 13);
    assert.ok(csv.includes('"Hello, ""world"""'));
  } finally {
    await fs.rm(dir, { recursive: true, force: true });
  }
});
test("Sheets payload and Apps Script redirect to GET", async () => {
  const seen = [];
  const server = http.createServer(async (req, res) => {
    let body = "";
    for await (const chunk of req) body += chunk;
    seen.push({ method: req.method, body });
    if (req.url === "/submit") {
      res.writeHead(302, { Location: "/reply" });
      res.end();
    } else {
      res.setHeader("Content-Type", "application/json");
      res.end('{"ok":true}');
    }
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    await saveSheets(
      { Name: "Test" },
      {
        sheetsUrl: `http://127.0.0.1:${server.address().port}/submit`,
        sheetsToken: "test-only",
      },
    );
    assert.deepEqual(JSON.parse(seen[0].body), {
      token: "test-only",
      headers: ["Name"],
      values: ["Test"],
    });
    assert.equal(seen[1].method, "GET");
    assert.equal(seen[1].body, "");
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
