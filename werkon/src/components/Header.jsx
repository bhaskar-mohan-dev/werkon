import "./Header.css";

function Header() {
  return (
    <div className="main-container">
      <svg
        className="logo"
        width="220"
        height="48"
        viewBox="0 0 220 48"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g fill="currentColor">
          <rect x="0" y="4" width="8" height="8" />
          <rect x="12" y="4" width="8" height="8" />
          <rect x="24" y="4" width="8" height="8" />

          <rect x="0" y="16" width="8" height="8" />
          <rect x="12" y="16" width="8" height="8" />
          <rect x="24" y="16" width="8" height="8" />

          <rect x="0" y="28" width="8" height="8" />
          <rect x="12" y="28" width="8" height="8" />
        </g>

        <text
          x="48"
          y="24"
          font-family="Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
          font-size="28"
          font-weight="500"
          dominant-baseline="middle"
          alignment-baseline="middle"
          fill="currentColor"
        >
          werkon
        </text>
      </svg>
      <div className="container">
        <button className="nav-option">work</button>
        <button className="nav-option">services</button>
        <button className="nav-option">about</button>
      </div>
    </div>
  );
}

export default Header;
