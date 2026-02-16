"use client";

import { useState } from "react";
import Link from "next/link";

export default function AnnouncementBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-brand-500 text-white text-sm text-center py-2 px-4 relative">
      <p>
        Free Lasting Power of Attorney (worth $100) for parents of Vivota
        students.
        <Link
          href="/promotions"
          className="underline font-semibold ml-1"
        >
          Learn more &rarr;
        </Link>
      </p>
      <button
        aria-label="Dismiss announcement"
        className="absolute right-4 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity"
        onClick={() => setDismissed(true)}
      >
        &#10005;
      </button>
    </div>
  );
}
