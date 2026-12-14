'use client';

import { useState } from "react";
import { getCompanyLogo } from "@/lib/CompanyLogos";

interface CompanyLogoProps {
  company: string;
  firstLetter: string;
}

export function CompanyLogo({ company, firstLetter }: CompanyLogoProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg flex-shrink-0 overflow-hidden p-2">
      {company && !hasError ? (
        <img
          ref={(img) => {
            // Catches pre-hydration load failures
            if (img && img.complete && img.naturalWidth === 0) {
              setHasError(true);
            }
          }}
          src={getCompanyLogo(company)}
          alt={`${company} logo`}
          className="w-full h-full object-contain"
          onError={() => setHasError(true)}
        />
      ) : (
        <span className="text-black font-bold text-xl">{firstLetter}</span>
      )}
    </div>
  );
}