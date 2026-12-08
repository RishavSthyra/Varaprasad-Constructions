"use client";

import { useEffect } from "react";
import { trackBookAppointment } from "../lib/google-ads.mjs";

export default function BookAppointmentConversion() {
  useEffect(() => {
    trackBookAppointment(window);
  }, []);
  return null;
}
