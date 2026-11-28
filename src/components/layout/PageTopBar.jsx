import NavButtonCorners from '../ornaments/NavButtonCorners';
import './PageTopBar.css';

export default function PageTopBar({ onBackHome, eyebrow, rightSlot, tight = false }) {
  return (
    <div className={`page-topbar ${tight ? 'page-topbar--tight' : ''}`}>
      <button type="button" onClick={onBackHome} className="nav-window-btn">
        <NavButtonCorners />
        <span>← Home</span>
      </button>

      {rightSlot || (eyebrow && <span className="page-topbar__eyebrow">{eyebrow}</span>)}
    </div>
  );
}
