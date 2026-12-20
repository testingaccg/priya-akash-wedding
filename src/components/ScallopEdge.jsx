/**
 * Razor-sharp SVG scalloped edge connecting two full-bleed color bands.
 */
export default function ScallopEdge({ topColor = '#1A3452', bottomColor = '#1F5B50' }) {
  return (
    <div
      className="relative -my-px w-full overflow-hidden leading-none"
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 32"
        preserveAspectRatio="none"
        className="block h-6 w-full sm:h-8"
      >
        <path
          d="M0,32 L0,16 Q25,0 50,16 T100,16 T150,16 T200,16 T250,16 T300,16 T350,16 T400,16 T450,16 T500,16 T550,16 T600,16 T650,16 T700,16 T750,16 T800,16 T850,16 T900,16 T950,16 T1000,16 T1050,16 T1100,16 T1150,16 T1200,16 L1200,32 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
