import type { IconType } from 'react-icons';
const CargoHoldIcon: IconType = ({ size = 25 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 28 28"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path fill="currentColor" opacity=".19" d="M2 7h24l-3 15H5z" />
    <path d="M2 7h24l-3 15H5zM7 7V4h14v3M5 8l4 4v5l-4 4M23 8l-4 4v5l4 4M9 17h10M4 24h20" />
  </svg>
);
export default CargoHoldIcon;
