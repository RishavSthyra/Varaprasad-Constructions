export const GOOGLE_ADS_ID = "AW-18615233400";
export const BOOK_APPOINTMENT_CONVERSION = {
  send_to: "AW-18615233400/o6mtCPnp1sUdEPjWt6xF",
  value: 1.0,
  currency: "INR",
};

// Shared by the sitewide tag and conversion component so child/parent effect
// ordering cannot queue a conversion before the Google Ads configuration.
export function initialiseGoogleAds(target) {
  target.dataLayer = target.dataLayer || [];
  target.gtag =
    target.gtag ||
    function () {
      target.dataLayer.push(arguments);
    };
  if (target.__vpGoogleAdsInitialised) return;
  target.__vpGoogleAdsInitialised = true;
  target.gtag("js", new Date());
  target.gtag("config", GOOGLE_ADS_ID);
}

export function trackBookAppointment(target) {
  if (target.location.pathname !== "/thank-you.html") return;
  initialiseGoogleAds(target);
  // Once per document load, including React Strict Mode/remounts. This matches
  // the requested page-load event; reloading the thank-you page fires again.
  if (target.__vpBookAppointmentTracked) return;
  target.__vpBookAppointmentTracked = true;
  target.gtag("event", "conversion", { ...BOOK_APPOINTMENT_CONVERSION });
}
