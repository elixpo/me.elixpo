"use client";

import { useEffect, useState } from "react";

// The site is a static export, so a year worked out while rendering is the build year.
// Render that in the HTML, then switch to the visitor's year once the page loads.
const BUILD_YEAR = new Date().getFullYear();

export default function CopyrightYear({ since }) {
  const [year, setYear] = useState(BUILD_YEAR);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{since && since < year ? `${since}–${year}` : year}</>;
}
