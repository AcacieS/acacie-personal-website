import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import siteConfig from '@src/data/siteConfig.json';
import { PROJECT_CATEGORIES } from '@src/data/projects';
import SvgDefs from '../ornaments/SvgDefs';
import AcanthusSideBorder from '../ornaments/AcanthusSideBorder';
import WatercolorBackground from '../ornaments/WatercolorBackground';
import FolioHeader from './FolioHeader';
import FolioFooter from './FolioFooter';
import HomeView from '../home/HomeView';
import AboutView from '../about/AboutView';
import ExperienceView from '../experience/ExperienceView';
import WorksView from '../works/WorksView';
import ContactView from '../contact/ContactView';
import './FolioShell.css';

const NAV_ITEMS = [
  { key: 'home', label: 'Home', path: '/' },
  { key: 'about', label: 'About', path: '/about' },
  { key: 'experience', label: 'Experience', path: '/experience' },
  { key: 'works', label: 'Works', path: '/works' },
  { key: 'contact', label: 'Contact', path: '/contact' },
];

const ROOM_ORDER = NAV_ITEMS.map((item) => item.key);
const PATH_BY_ROOM = Object.fromEntries(NAV_ITEMS.map((item) => [item.key, item.path]));

function roomFromPathname(pathname) {
  const clean = (pathname || '/').toLowerCase().replace(/\/+$/, '') || '/';
  if (clean === '/about') return 'about';
  if (clean === '/experience') return 'experience';
  if (clean === '/works' || clean === '/portfolio') return 'works';
  if (clean === '/contact') return 'contact';
  return 'home';
}

export default function FolioShell() {
  const location = useLocation();
  const navigate = useNavigate();

  const [room, setRoom] = useState(() => roomFromPathname(location.pathname));
  const [worksCategory, setWorksCategory] = useState(PROJECT_CATEGORIES[0]?.key || 'Game');
  const [worksProjectId, setWorksProjectId] = useState(null);

  const [enterAnim, setEnterAnim] = useState('');
  const [stageKey, setStageKey] = useState(0);
  const [ghost, setGhost] = useState(null);
  const timerRef = useRef(null);
  const currentRef = useRef({ room, worksCategory, worksProjectId });

  useEffect(() => {
    currentRef.current = { room, worksCategory, worksProjectId };
  }, [room, worksCategory, worksProjectId]);

  useEffect(() => {
    function handlePopState() {
      const targetRoom = roomFromPathname(window.location.pathname);
      const prev = currentRef.current;
      if (targetRoom === prev.room) return;

      const prevIdx = ROOM_ORDER.indexOf(prev.room);
      const nextIdx = ROOM_ORDER.indexOf(targetRoom);
      const dir = nextIdx < prevIdx ? 'out' : 'in';

      if (timerRef.current) clearTimeout(timerRef.current);
      setGhost({
        room: prev.room,
        worksCategory: prev.worksCategory,
        worksProjectId: prev.worksProjectId,
        exitClass: dir === 'out' ? 'page-exit-right' : 'page-exit-left',
      });
      setRoom(targetRoom);
      if (targetRoom !== 'works') setWorksProjectId(null);
      setEnterAnim(dir === 'out' ? 'frame-enter-out' : 'frame-enter-in');
      setStageKey((k) => k + 1);

      timerRef.current = setTimeout(() => {
        setGhost(null);
        setEnterAnim('');
      }, 550);
    }

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function slideToRoom(targetRoom, options = {}) {
    const nextCategory = options.category ?? worksCategory;
    const nextProjectId =
      options.projectId !== undefined
        ? options.projectId
        : targetRoom === 'works'
          ? null
          : worksProjectId;

    if (
      targetRoom === room &&
      nextCategory === worksCategory &&
      nextProjectId === worksProjectId
    ) {
      return;
    }

    const prevIdx = ROOM_ORDER.indexOf(room);
    const nextIdx = ROOM_ORDER.indexOf(targetRoom);
    const dir = nextIdx < prevIdx ? 'out' : 'in';

    if (timerRef.current) clearTimeout(timerRef.current);
    setGhost({
      room,
      worksCategory,
      worksProjectId,
      exitClass: dir === 'out' ? 'page-exit-right' : 'page-exit-left',
    });

    setRoom(targetRoom);
    setWorksCategory(nextCategory);
    setWorksProjectId(targetRoom === 'works' ? nextProjectId : null);
    setEnterAnim(dir === 'out' ? 'frame-enter-out' : 'frame-enter-in');
    setStageKey((k) => k + 1);

    const targetPath = PATH_BY_ROOM[targetRoom] || '/';
    if (location.pathname !== targetPath) {
      navigate(targetPath);
    }

    timerRef.current = setTimeout(() => {
      setGhost(null);
      setEnterAnim('');
    }, 550);
  }

  function handleJumpCategory(categoryKey) {
    slideToRoom('works', { category: categoryKey, projectId: null });
  }

  function handleJumpProject(categoryKey, projectId) {
    slideToRoom('works', { category: categoryKey, projectId });
  }

  function handleChangeWorksState(nextCat, nextProjId) {
    setWorksCategory(nextCat);
    setWorksProjectId(nextProjId);
  }

  function renderView(viewRoom, viewAnim, cat, projId, interactive = true) {
    const navFn = interactive ? (r) => slideToRoom(r) : () => {};
    if (viewRoom === 'about') {
      return (
        <AboutView
          animClass={viewAnim}
          onNavigate={navFn}
          onJumpCategory={interactive ? handleJumpCategory : () => {}}
        />
      );
    }
    if (viewRoom === 'experience') {
      return <ExperienceView animClass={viewAnim} onNavigate={navFn} />;
    }
    if (viewRoom === 'works') {
      return (
        <WorksView
          animClass={viewAnim}
          activeCategory={cat}
          activeProjectId={projId}
          onNavigate={navFn}
          onChangeWorksState={interactive ? handleChangeWorksState : () => {}}
        />
      );
    }
    if (viewRoom === 'contact') {
      return <ContactView animClass={viewAnim} onNavigate={navFn} />;
    }
    return (
      <HomeView
        animClass={viewAnim}
        onNavigate={navFn}
        onJumpProject={interactive ? handleJumpProject : () => {}}
      />
    );
  }

  const { identity } = siteConfig;

  return (
    <div className="folio-outer cold-press-paper">
      <SvgDefs />

      <div className="folio-shell">
        <AcanthusSideBorder side="left" />

        <div className="folio-center">
          <WatercolorBackground />

          <FolioHeader
            identity={identity}
            navItems={NAV_ITEMS}
            activeRoom={room}
            onSelectRoom={slideToRoom}
          />

          <main className="folio-stage">
            <div key={stageKey} className="folio-stage__active">
              {renderView(room, enterAnim, worksCategory, worksProjectId, true)}
            </div>

            {ghost && (
              <div className="folio-stage__ghost" aria-hidden="true">
                {renderView(
                  ghost.room,
                  ghost.exitClass,
                  ghost.worksCategory,
                  ghost.worksProjectId,
                  false
                )}
              </div>
            )}
          </main>

          <FolioFooter quote={identity.quote} location={identity.footerLocation} />
        </div>

        <AcanthusSideBorder side="right" />
      </div>
    </div>
  );
}
