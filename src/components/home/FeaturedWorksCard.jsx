import WindowCorners from '../ornaments/WindowCorners';
import './FeaturedWorksCard.css';

export default function FeaturedWorksCard({
  items,
  totalProjects,
  onOpenAll,
  onSelectProject,
}) {
  return (
    <div className="an-window cold-press-paper featured-works">
      <WindowCorners />
      <div className="row-between font-tech featured-works__header">
        <span>FEATURED WORKS</span>
        <button type="button" onClick={onOpenAll} className="btn-text-link">
          All {totalProjects} →
        </button>
      </div>

      <div className="featured-works__grid">
        {items.map(({ category, projectId, tag, shortTech, accent, project }) => {
          const isSage = accent === 'sage';
          return (
            <button
              key={`${category}-${projectId}`}
              type="button"
              onClick={() => onSelectProject(category, project.id)}
              className={`featured-works__card ${isSage ? 'featured-works__card--sage' : ''}`}
            >
              <div className="row-between font-tech featured-works__tag-row">
                <span>{tag || project.highlight || category}</span>
                <span className="featured-works__arrow">→</span>
              </div>
              <div className="font-editorial featured-works__title">{project.title}</div>
              <div className="featured-works__tech">{shortTech || project.language}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
