export const createProductImage = ({ title, accent, secondary, badge }) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600" fill="none">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="800" y2="600" gradientUnits="userSpaceOnUse">
          <stop stop-color="${accent}" />
          <stop offset="1" stop-color="${secondary}" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" rx="40" fill="url(#bg)" />
      <circle cx="640" cy="120" r="130" fill="white" fill-opacity="0.16" />
      <circle cx="170" cy="470" r="170" fill="white" fill-opacity="0.14" />
      <rect x="90" y="120" width="300" height="24" rx="12" fill="white" fill-opacity="0.9" />
      <rect x="90" y="170" width="220" height="18" rx="9" fill="white" fill-opacity="0.55" />
      <rect x="90" y="395" width="250" height="80" rx="28" fill="white" fill-opacity="0.16" />
      <text x="90" y="310" fill="#ffffff" font-family="Arial, Helvetica, sans-serif" font-size="52" font-weight="700">
        ${title}
      </text>
      <text x="90" y="450" fill="#ffffff" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="600">
        ${badge}
      </text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};
