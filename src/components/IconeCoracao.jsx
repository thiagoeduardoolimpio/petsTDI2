// Coração desenhado em SVG (cheio quando favoritado).
function IconeCoracao({ cheio = false }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
      <path
        d="M12 21s-7.5-4.6-9.6-9.4C1 8.3 2.9 5 6.2 5c2.1 0 3.8 1.2 5.8 3.4C14 6.2 15.7 5 17.8 5c3.3 0 5.2 3.3 3.8 6.6C19.5 16.4 12 21 12 21Z"
        fill={cheio ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default IconeCoracao;