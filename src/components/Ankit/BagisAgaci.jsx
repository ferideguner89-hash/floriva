import React, { useId } from "react";
import "./BagisAgaci.css";

const yapraklar = [
  [86, 110, -24], [117, 83, -32], [149, 66, 12], [177, 91, 32],
  [208, 112, -14], [229, 141, 25], [61, 145, -30], [96, 151, 8],
  [129, 120, -20], [158, 138, 28], [185, 155, -24], [213, 170, 16],
  [78, 180, 20], [119, 180, -25], [150, 192, 12], [178, 185, 29],
];

export default function BagisAgaci({ tutar }) {
  const kimlik = useId();
  const etki = Math.max(0, Math.min(1, (Number(tutar) || 0) / 500));

  return (
    <figure className="floriva-agac mb-0">
      <svg className="floriva-agac__gorsel" viewBox="0 0 300 300" role="img" aria-label="Yeşil yaprakları olan ağaç">
        <defs>
          <linearGradient id={kimlik + "-govde"}>
            <stop stopColor="#af8961" />
            <stop offset="1" stopColor="#5d4632" />
          </linearGradient>
          <radialGradient id={kimlik + "-yaprak"} cx=".34" cy=".23" r=".78">
            <stop stopColor={`hsl(99, 36%, ${55 + etki * 10}%)`} />
            <stop offset=".56" stopColor={`hsl(111, 35%, ${39 + etki * 8}%)`} />
            <stop offset="1" stopColor="#295039" />
          </radialGradient>
          <radialGradient id={kimlik + "-golge"}>
            <stop stopColor="#284b32" stopOpacity=".3" />
            <stop offset="1" stopColor="#284b32" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="151" cy="271" rx="76" ry="13" fill={`url(#${kimlik}-golge)`} />
        <path
          d="M122 270c14-7 17-24 18-44 2-20-5-34-18-44l-31-25 5-7 39 26 14 14c5-18 4-38 1-55l9-2c6 20 7 39 2 61 14-13 27-20 46-25l4 8c-19 8-41 22-49 42-4 16-2 40 15 51-18 5-38 6-55 0Z"
          fill={`url(#${kimlik}-govde)`}
        />
        <path d="M139 263c10-17 11-37 10-53" fill="none" stroke="#d2ad81" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" />

        <path
          d="M54 190c-18-7-25-30-14-49-5-19 7-39 26-44 3-24 24-40 47-39 12-20 39-26 60-16 17-1 35 9 42 25 22 4 35 20 36 40 20 11 24 34 14 51 4 19-9 35-28 39-15 16-39 18-60 10-16 13-45 14-63 2-23 7-47 0-60-19Z"
          fill="#365e41"
        />
        <g fill={`url(#${kimlik}-yaprak)`}>
          <path d="M48 166c-11-17-1-40 15-46 5-22 27-34 48-26 21 2 33 18 32 35 7 24-9 47-29 56-21 14-53 9-66-19Z" />
          <path d="M162 143c-3-22 10-39 29-45 23-9 49 3 54 26 18 13 19 33 7 47-11 18-37 25-54 14-22-2-40-19-36-42Z" />
          <path d="M93 110c-9-16 1-39 19-47 12-18 36-23 54-14 22-1 41 16 42 36 7 23-8 44-29 51-24 13-68 0-86-26Z" />
          <path d="M100 168c-4-20 14-40 34-40 18-9 44-4 54 11 17 10 24 30 15 46-9 18-32 24-50 19-19 8-45-2-49-17-4-6-6-12-4-19Z" />
        </g>
        <g fill="#d9ebb6" fillOpacity=".3" aria-hidden="true">
          {yapraklar.map(([x, y, aci]) => (
            <path key={x} transform={`translate(${x} ${y}) rotate(${aci})`} d="M-8 3C-5-4 3-6 9-4 6 3-1 7-8 3Z" />
          ))}
        </g>
      </svg>
    </figure>
  );
}
