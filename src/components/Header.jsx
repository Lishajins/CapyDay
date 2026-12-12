import { CapyHeaderIcon } from './CapyIllustrations.jsx';

export function Header() {
  return (
    <header className="app-header">
      <div className="header-brand">
        <CapyHeaderIcon />
        <span className="header-title">capyday</span>
      </div>
    </header>
  );
}
