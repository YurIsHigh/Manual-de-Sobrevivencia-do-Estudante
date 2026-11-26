"use client";

import React from "react";

export default function AcademicDoodleBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle radial depth gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(37, 99, 235, 0.06), transparent 65%)",
        }}
      />

      {/* Repeatable thin-line academic & tech doodle SVG pattern */}
      <svg
        className="h-full w-full text-[#0A2463] dark:text-blue-300 opacity-[0.045] dark:opacity-[0.06]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="boraali-academic-doodles"
            width="220"
            height="220"
            patternUnits="userSpaceOnUse"
          >
            {/* Graduation Cap */}
            <g
              transform="translate(18, 22) rotate(-8)"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="18,4 34,11 18,18 2,11" />
              <path d="M8,14 v7 c0,3 20,3 20,0 v-7" />
              <line x1="34" y1="11" x2="34" y2="21" />
            </g>

            {/* Open Book */}
            <g
              transform="translate(120, 18) rotate(6)"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2,6 c6,-2 11,-1 14,2 c3,-3 8,-4 14,-2 v18 c-6,-2 -11,-1 -14,2 c-3,-3 -8,-4 -14,-2 z" />
              <line x1="16" y1="8" x2="16" y2="26" />
            </g>

            {/* Lightbulb (Idea) */}
            <g
              transform="translate(178, 72) rotate(12)"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12,2 a9,9 0 0,0 -5,16.4 v3.6 h10 v-3.6 a9,9 0 0,0 -5,-16.4 z" />
              <line x1="9" y1="25" x2="15" y2="25" />
            </g>

            {/* Location Pin / Compass */}
            <g
              transform="translate(65, 86)"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14,2 a10,10 0 0,0 -10,10 c0,7 10,16 10,16 s10,-9 10,-16 a10,10 0 0,0 -10,-10 z" />
              <circle cx="14" cy="12" r="3.5" />
            </g>

            {/* Atom / Science */}
            <g
              transform="translate(18, 150)"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            >
              <ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(30 16 16)" />
              <ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(-30 16 16)" />
              <circle cx="16" cy="16" r="2" fill="currentColor" />
            </g>

            {/* Code Brackets / Tech */}
            <g
              transform="translate(110, 155) rotate(-5)"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9,6 3,12 9,18" />
              <polyline points="21,6 27,12 21,18" />
              <line x1="17" y1="4" x2="13" y2="20" />
            </g>

            {/* Pencil */}
            <g
              transform="translate(174, 158) rotate(25)"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4,22 l2,-6 l12,-12 l4,4 l-12,12 z" />
              <line x1="15" y1="7" x2="19" y2="11" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#boraali-academic-doodles)" />
      </svg>
    </div>
  );
}
