/**
 * The DYGI road — a small pixel truck that drives across a dashed road.
 *
 * Used under the home hero and on the Drive page. Pure SVG/CSS, no image
 * request, and it parks in the middle when reduced motion is requested.
 */
export function DriveRoad({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`relative h-20 w-full overflow-hidden ${className}`}>
      <div className="absolute inset-x-0 bottom-6 border-t-2 border-dashed border-[#5E5146]/80" />
      <div className="drive-truck absolute bottom-2 left-0">
        <svg
          width="180"
          height="64"
          viewBox="0 0 160 58"
          fill="none"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {/* trailer */}
          <rect x="4" y="16" width="92" height="30" fill="#F4F1EA" />
          <rect x="4" y="16" width="92" height="4" fill="#FB8500" />
          <rect x="10" y="28" width="12" height="12" fill="#FB8500" />
          <text
            x="28"
            y="38"
            fill="#12100F"
            fontFamily="monospace"
            fontSize="12"
            fontWeight="700"
            letterSpacing="1.5"
          >
            DRIVE
          </text>
          {/* cab */}
          <rect x="96" y="22" width="46" height="24" fill="#FB8500" />
          <rect x="104" y="27" width="17" height="10" fill="#12100F" />
          <rect x="124" y="27" width="10" height="10" fill="#12100F" />
          <rect x="96" y="40" width="46" height="6" fill="#E07800" />
          {/* wheels */}
          <rect x="18" y="46" width="14" height="10" fill="#12100F" />
          <rect x="21" y="49" width="8" height="4" fill="#B8B2A7" />
          <rect x="108" y="46" width="14" height="10" fill="#12100F" />
          <rect x="111" y="49" width="8" height="4" fill="#B8B2A7" />
          {/* light */}
          <rect x="140" y="34" width="3" height="4" fill="#F4F1EA" />
        </svg>
      </div>
    </div>
  );
}
