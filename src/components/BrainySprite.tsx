import styles from "./Brainy.module.css";

/** Brainy, drawn on a 48 × 44 pixel grid. */
export function BrainySprite({ size }: { size: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size * 44 / 48}
      viewBox="0 0 48 44" shapeRendering="crispEdges" className={styles.sprite}>
      {/* Star clip and glass dome */}
      <path fill="#100e29" d="M18 3h12v2h5v3h4v6h3v4h3v12h-4v4h-5v3H12v-3H7v-4H3V18h3v-4h3V8h4V5h5z"/>
      <path fill="#50d9ed" d="M18 5h12v2h5v3h2v7H11v-7h2V7h5z"/>
      <path fill="#d4fff9" d="M18 5h12v2H18zM13 7h5v2h-5zM11 10h2v4h-2z"/>
      <path fill="#9b317b" d="M15 10h3V8h5v2h2V8h5v2h3v3h2v5H13v-5h2z"/>
      <path fill="#ff80c1" d="M15 12h3V9h4v3h1v5h-4v-3h-2v3h-3v-3h1zm10 0h1V9h4v3h3v2h1v3h-5v-2h-2v2h-2z"/>
      <path fill="#ffcee7" d="M18 10h3v2h-3zm9 0h2v2h-2zm3 3h2v2h-2z"/>
      <path fill="#ffb626" d="M37 1h3v4h4v3h-4v4h-3V8h-4V5h4z"/>
      <path fill="#fff4a8" d="M37 3h2v2h3v2h-3v2h-2V7h-2V5h2z"/>
      {/* Earpieces, mint shell and recessed display */}
      <path fill="#048d91" d="M4 20h5v9H4zm35 0h5v9h-5zM9 17h30v3h2v10h-3v3h-4v2H14v-2h-4v-3H7V20h2z"/>
      <path fill="#92ffdd" d="M8 18h2v-2h28v2h2v11h-3v3H11v-3H8z"/>
      <path fill="#f1fff8" d="M10 16h25v2H10zM8 18h3v6H8z"/>
      <path fill="#24d9af" d="M5 20h2v6H5zm36 0h2v6h-2zM11 31h26v2H11z"/>
      <path fill="#11132e" d="M13 19h22v2h2v7h-2v2H13v-2h-2v-7h2z"/>
      <g className={styles.eyes} fill="#5effdc">
        <path d="M16 21h3v5h-3zm13 0h3v5h-3z"/>
        <path fill="#fff" d="M16 21h2v2h-2zm13 0h2v2h-2z"/>
      </g>
      <path fill="#ff87bc" d="M13 26h4v2h-4zm18 0h4v2h-4z"/>
      <path fill="#98fff3" d="M21 25h2v2h2v-2h2v2h-1v1h-4v-1h-1z"/>
      {/* Floating hands and a tiny heart battery */}
      <path fill="#100e29" d="M15 34h18v7h-3v2H18v-2h-3zM7 34h6v6H6v-4h1zm31 0h6v-3h3v7h-3v2h-6z"/>
      <path fill="#25c7ac" d="M17 35h14v5h-2v2H19v-2h-2zM8 35h4v4H8zm31 0h6v3h-6z"/>
      <path fill="#a4ffed" d="M18 35h12v4H18zM8 35h4v2H8zm31 0h4v2h-4zm5-3h2v4h-2z"/>
      <path fill="#eb4486" d="M21 36h2v1h2v-1h2v2h-1v1h-1v1h-2v-1h-1v-1h-1z"/>
    </svg>
  );
}
