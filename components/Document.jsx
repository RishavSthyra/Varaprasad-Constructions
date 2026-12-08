import Script from "next/script";
import SiteRuntime from "./SiteRuntime";
import GoogleAds from "./GoogleAds";

export default function Document({ children, light = false }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/vendor/bootstrap.min.css" />
        <link rel="stylesheet" href="/css/mainvp.css" />
      </head>
      <body className={light ? "page-light-header" : undefined}>
        {children}
        <SiteRuntime />
        <GoogleAds />
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-WB97FGHF"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
