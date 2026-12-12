export function BottomNav({ activeTab, onSelectTab }) {
  return (
    <nav className="bottom-nav" aria-label="Primary navigation">
      <button
        type="button"
        className={`nav-tab ${activeTab === 'today' ? 'is-active' : ''}`}
        onClick={() => onSelectTab('today')}
        aria-current={activeTab === 'today' ? 'page' : undefined}
      >
        <svg
          className="nav-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M9 12.5l2 2 4-4.5" />
        </svg>
        <span className="nav-label">Today</span>
      </button>

      <button
        type="button"
        className={`nav-tab ${activeTab === 'missed' ? 'is-active' : ''}`}
        onClick={() => onSelectTab('missed')}
        aria-current={activeTab === 'missed' ? 'page' : undefined}
      >
        <svg
          className="nav-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7.5v5l3 2" />
        </svg>
        <span className="nav-label">Missed</span>
      </button>
    </nav>
  );
}
