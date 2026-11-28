import siteConfig from '@src/data/siteConfig.json';
import experiencesData from '@src/data/experiences.json';
import { findProject, getTotalProjectCount } from '@src/data/projects';
import HeroWindow from './HeroWindow';
import ExperiencePreviewCard from './ExperiencePreviewCard';
import FeaturedWorksCard from './FeaturedWorksCard';
import './HomeView.css';

export default function HomeView({ animClass, onNavigate, onJumpProject }) {
  const { identity, home } = siteConfig;
  const totalProjects = getTotalProjectCount();
  const previewExperiences = experiencesData.slice(0, home.experiencePreviewCount || 2);

  const featuredItems = (home.featuredWorks || [])
    .map((entry) => {
      const project = findProject(entry.category, entry.projectId);
      return project ? { ...entry, project } : null;
    })
    .filter(Boolean);

  return (
    <div className={`${animClass} page-inner home-view`}>
      <HeroWindow
        identity={identity}
        description={home.description}
        totalProjects={totalProjects}
        onNavigate={onNavigate}
      />

      <div className="home-view__previews">
        <ExperiencePreviewCard
          experiences={previewExperiences}
          onOpen={() => onNavigate('experience')}
        />
        <FeaturedWorksCard
          items={featuredItems}
          totalProjects={totalProjects}
          onOpenAll={() => onNavigate('works')}
          onSelectProject={onJumpProject}
        />
      </div>
    </div>
  );
}
