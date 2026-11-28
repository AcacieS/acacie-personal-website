import { useState } from 'react';
import './PortraitCard.css';

export default function PortraitCard({ identity, about, onContact }) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <aside className="an-window-sage portrait-card">
      <div>
        <div className="portrait-card__arch">
          {about.profileImage && !avatarFailed ? (
            <img
              src={about.profileImage}
              alt={about.profileImageAlt || identity.name}
              onError={() => setAvatarFailed(true)}
              className="portrait-card__img"
            />
          ) : (
            <>
              <div className="font-editorial portrait-card__fallback-name">{identity.name}</div>
              <div className="font-tech portrait-card__fallback-monogram">
                {identity.monogram}
              </div>
            </>
          )}
        </div>

        <div className="portrait-card__facts">
          {(about.facts || []).map((fact) => (
            <div key={fact.label} className="row-between portrait-card__fact">
              <span className="portrait-card__fact-label">{fact.label}</span>
              <span className="portrait-card__fact-value">{fact.value}</span>
            </div>
          ))}
        </div>
      </div>

      <button type="button" onClick={onContact} className="portrait-card__cta">
        <span>Get in Touch</span>
        <span className="portrait-card__cta-arrow">→</span>
      </button>
    </aside>
  );
}
