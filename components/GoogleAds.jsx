"use client";

import { useEffect } from "react";
import Script from "next/script";
import { GOOGLE_ADS_ID, initialiseGoogleAds } from "../lib/google-ads.mjs";

export default function GoogleAds() {
  useEffect(() => {
    initialiseGoogleAds(window);
  }, []);
  return (
    <Script
      id="google-ads-tag"
      src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
      strategy="afterInteractive"
    />
  );
}
