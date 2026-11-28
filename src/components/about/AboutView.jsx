import siteConfig from '@src/data/siteConfig.json';
import skillsData from '@src/data/skills.json';
import PageTopBar from '../layout/PageTopBar';
import WindowCorners from '../ornaments/WindowCorners';
import FormattedText from '../ornaments/FormattedText';
import PortraitCard from './PortraitCard';
import TechnicalDomains from './TechnicalDomains';
import './AboutView.css';

export default function AboutView({ animClass, onNavigate, onJumpCategory }) {
  const { identity, about } = siteConfig;

  return (
    <div className={`${animClass} page-inner`}>
      <PageTopBar
        onBackHome={() => onNavigate('home')}
        eyebrow="ABOUT & TECHNICAL STACK"
      />

      <div className="about-view__grid">
        <PortraitCard
          identity={identity}
          about={about}
          onContact={() => onNavigate('contact')}
        />

        <section className="an-window cold-press-paper about-profile">
          <WindowCorners />
          <div>
            <div className="font-tech about-profile__eyebrow">
              {about.sectionLabel || 'Profile'}
            </div>
            <h2 className="font-editorial about-profile__heading">{about.heading}</h2>

            {(about.paragraphs || []).map((paragraph, idx) => (
              <p key={idx} className="about-profile__paragraph">
                <FormattedText text={paragraph} />
              </p>
            ))}

            {about.showQuote && (
              <p className="editorial-quote about-profile__quote">“{identity.quote}”</p>
            )}
          </div>

          <TechnicalDomains skills={skillsData} onOpenCategory={onJumpCategory} />
        </section>
      </div>
    </div>
  );
}
