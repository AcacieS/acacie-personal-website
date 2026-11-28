import NavButtonCorners from '../ornaments/NavButtonCorners';
import './FolioHeader.css';

export default function FolioHeader({ identity, navItems, activeRoom, onSelectRoom }) {
  return (
    <header className="folio-header cold-press-paper">
      <button
        type="button"
        onClick={() => onSelectRoom('home')}
        className="folio-header__brand"
      >
        <span className="folio-header__monogram">{identity.monogram}</span>
        <div>
          <div className="folio-header__name">{identity.name}</div>
          <div className="folio-header__role">{identity.role}</div>
        </div>
      </button>

      <nav className="folio-header__nav" aria-label="Primary">
        {navItems.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => onSelectRoom(item.key)}
            className={`nav-window-btn ${activeRoom === item.key ? 'active' : ''}`}
            aria-current={activeRoom === item.key ? 'page' : undefined}
          >
            <NavButtonCorners />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </header>
  );
}
