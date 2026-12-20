import React from 'react';

export default function TeamBadge({ tag, color = '#ff5500', size = 36 }) {
  const shortTag = (tag || 'FF').slice(0, 4).toUpperCase();
  const fontSize = shortTag.length >= 4 ? 9 : shortTag.length === 3 ? 10.5 : 12;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-label={`${shortTag} badge`}
      style={{ flexShrink: 0 }}
    >
      <defs>
        <linearGradient id={`grad-${shortTag}-${color.replace('#', '')}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.95" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <polygon
        points="20,2 37,9 34,28 20,38 6,28 3,9"
        fill={`url(#grad-${shortTag}-${color.replace('#', '')})`}
        stroke={color}
        strokeWidth="1.6"
      />
      <polygon
        points="20,5 34,11 31.5,26.5 20,34.5 8.5,26.5 6,11"
        fill="rgba(8, 9, 12, 0.58)"
      />
      <text
        x="20"
        y="23.5"
        textAnchor="middle"
        fill="#f8fafc"
        fontSize={fontSize}
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
        letterSpacing="0.5"
      >
        {shortTag}
      </text>
    </svg>
  );
}
