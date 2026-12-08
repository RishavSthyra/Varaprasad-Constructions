import test from "node:test";
import assert from "node:assert/strict";
import {
  initialiseGoogleAds,
  trackBookAppointment,
  GOOGLE_ADS_ID,
  BOOK_APPOINTMENT_CONVERSION,
} from "../lib/google-ads.mjs";

const browser = (pathname = "/") => ({ location: { pathname } });
const commands = (target) => target.dataLayer.map((entry) => Array.from(entry));

test("Google Ads initializes once and retains existing dataLayer entries", () => {
  const target = browser();
  const existing = { event: "existing-gtm-event" };
  target.dataLayer = [existing];
  initialiseGoogleAds(target);
  initialiseGoogleAds(target);
  assert.equal(target.dataLayer[0], existing);
  assert.equal(target.dataLayer.length, 3);
  assert.deepEqual(Array.from(target.dataLayer[2]), ["config", GOOGLE_ADS_ID]);
});

test("thank-you conversion has exact destination/value/currency and config comes first", () => {
  const target = browser("/thank-you.html");
  // Child conversion effect may run before the parent sitewide tag effect.
  trackBookAppointment(target);
  initialiseGoogleAds(target);
  trackBookAppointment(target);
  assert.deepEqual(
    commands(target).map((entry) => entry[0]),
    ["js", "config", "event"],
  );
  assert.deepEqual(commands(target)[2], [
    "event",
    "conversion",
    BOOK_APPOINTMENT_CONVERSION,
  ]);
});

test("normal pages and enquiry-button interactions do not count as conversions", () => {
  for (const pathname of [
    "/",
    "/index.html",
    "/contact.html",
    "/projects.html",
    "/blog/post.html",
  ]) {
    const target = browser(pathname);
    initialiseGoogleAds(target);
    trackBookAppointment(target);
    assert.equal(commands(target).filter((c) => c[0] === "event").length, 0);
  }
});

test("existing gtag function is retained; fresh thank-you loads each get an event", () => {
  for (let load = 0; load < 2; load++) {
    const target = browser("/thank-you.html");
    const calls = [];
    const existing = (...args) => calls.push(args);
    target.gtag = existing;
    trackBookAppointment(target);
    assert.equal(target.gtag, existing);
    assert.equal(calls.filter((c) => c[0] === "event").length, 1);
  }
});
