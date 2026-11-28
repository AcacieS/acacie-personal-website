import { useState } from 'react';
import './TechnicalDomains.css';

export default function TechnicalDomains({ skills, onOpenCategory }) {
  const [activeSkillId, setActiveSkillId] = useState(skills[0]?.id || 'Game');
  const activeSkill = skills.find((s) => s.id === activeSkillId) || skills[0];

  return (
    <div className="tech-domains">
      <div className="row-between tech-domains__header">
        <span className="font-tech tech-domains__eyebrow">Technical Domains</span>
        {activeSkill && (
          <button
            type="button"
            onClick={() => onOpenCategory(activeSkill.id)}
            className="btn-text-link"
          >
            Open {activeSkill.name} Projects →
          </button>
        )}
      </div>

      <div className="tech-domains__pills">
        {skills.map((skill) => {
          const isActive = skill.id === activeSkill?.id;
          return (
            <button
              key={skill.id}
              type="button"
              onClick={() => setActiveSkillId(skill.id)}
              className={`tech-domains__pill ${isActive ? 'active' : ''}`}
            >
              <span className="tech-domains__pill-logo">
                <img src={skill.img} alt={`${skill.name} icon`} />
              </span>
              <span>{skill.name}</span>
            </button>
          );
        })}
      </div>

      {activeSkill && (
        <div key={activeSkill.id} className="inner-sienna-wash pane-swap tech-domains__detail">
          <div className="project-mat tech-domains__detail-logo">
            <img src={activeSkill.img} alt={`${activeSkill.name} logo`} />
          </div>
          <div className="tech-domains__detail-body">
            <div className="row-between tech-domains__detail-top">
              <span className="tech-domains__detail-title">
                {activeSkill.label || activeSkill.name}
              </span>
              <span className="font-tech tech-domains__detail-tools">
                {activeSkill.codeLanguages}
              </span>
            </div>
            {activeSkill.note && (
              <p className="tech-domains__detail-note">{activeSkill.note}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
