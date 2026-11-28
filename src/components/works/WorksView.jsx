import { useEffect, useRef, useState } from 'react';
import { PROJECT_CATEGORIES, PROJECTS_BY_CATEGORY } from '@src/data/projects';
import PageTopBar from '../layout/PageTopBar';
import WindowCorners from '../ornaments/WindowCorners';
import ProjectCard from './ProjectCard';
import ProjectDetailWindow from './ProjectDetailWindow';
import './WorksView.css';

const CATEGORY_ORDER = PROJECT_CATEGORIES.map((c) => c.key);

function WorksStageContent({ category, projectId, onOpenProject, onCloseProject }) {
  const list = PROJECTS_BY_CATEGORY[category] || [];
  const selected = projectId ? list.find((p) => p.id === projectId) : null;

  if (selected) {
    return (
      <ProjectDetailWindow
        project={selected}
        category={category}
        onBack={onCloseProject}
      />
    );
  }

  return (
    <div className="works-grid">
      {list.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onOpen={() => onOpenProject(project.id)}
        />
      ))}
    </div>
  );
}

export default function WorksView({
  animClass,
  activeCategory,
  activeProjectId,
  onNavigate,
  onChangeWorksState,
}) {
  const [ghost, setGhost] = useState(null);
  const [enterAnim, setEnterAnim] = useState('');
  const [trackKey, setTrackKey] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function slideWorks(dir, nextCategory, nextProjectId) {
    if (timerRef.current) clearTimeout(timerRef.current);

    setGhost({
      category: activeCategory,
      projectId: activeProjectId,
      exitClass: dir === 'right' ? 'works-exit-left' : 'works-exit-right',
    });
    setEnterAnim(dir === 'right' ? 'works-enter-right' : 'works-enter-left');
    setTrackKey((k) => k + 1);
    onChangeWorksState(nextCategory, nextProjectId);

    timerRef.current = setTimeout(() => {
      setGhost(null);
      setEnterAnim('');
    }, 730);
  }

  function handleCategoryClick(nextCat) {
    if (nextCat === activeCategory && !activeProjectId) return;
    const prevIdx = CATEGORY_ORDER.indexOf(activeCategory);
    const nextIdx = CATEGORY_ORDER.indexOf(nextCat);
    const dir = nextIdx >= prevIdx ? 'right' : 'left';
    slideWorks(dir, nextCat, null);
  }

  function handleOpenProject(projectId) {
    slideWorks('right', activeCategory, projectId);
  }

  function handleCloseProject() {
    if (!activeProjectId) return;
    slideWorks('left', activeCategory, null);
  }

  const categoryTabs = (
    <div className="works-tabs" role="tablist" aria-label="Project categories">
      {PROJECT_CATEGORIES.map((cat) => (
        <button
          key={cat.key}
          type="button"
          role="tab"
          aria-selected={cat.key === activeCategory}
          onClick={() => handleCategoryClick(cat.key)}
          className={`works-tabs__btn ${cat.key === activeCategory ? 'active' : ''}`}
        >
          {cat.label}{' '}
          <span className="font-tech works-tabs__count">({cat.items.length})</span>
        </button>
      ))}
    </div>
  );

  return (
    <div className={`${animClass} page-inner`}>
      <PageTopBar
        onBackHome={() => onNavigate('home')}
        rightSlot={categoryTabs}
        tight
      />

      <div className="an-window cold-press-paper works-frame">
        <WindowCorners />

        <div key={trackKey} className={enterAnim}>
          <WorksStageContent
            category={activeCategory}
            projectId={activeProjectId}
            onOpenProject={handleOpenProject}
            onCloseProject={handleCloseProject}
          />
        </div>

        {ghost && (
          <div className={`works-frame__ghost ${ghost.exitClass}`} aria-hidden="true">
            <WorksStageContent
              category={ghost.category}
              projectId={ghost.projectId}
              onOpenProject={() => {}}
              onCloseProject={() => {}}
            />
          </div>
        )}
      </div>
    </div>
  );
}
