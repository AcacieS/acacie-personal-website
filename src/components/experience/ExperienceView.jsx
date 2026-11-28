import { useState } from 'react';
import experiencesData from '@src/data/experiences.json';
import educationsData from '@src/data/educations.json';
import PageTopBar from '../layout/PageTopBar';
import JourneyListWindow from './JourneyListWindow';
import JourneyDetailWindow from './JourneyDetailWindow';
import './ExperienceView.css';

export default function ExperienceView({ animClass, onNavigate }) {
  const defaultId = experiencesData[1]?.id || experiencesData[0]?.id || educationsData[0]?.id;
  const [selectedId, setSelectedId] = useState(defaultId);
  const [selectedKind, setSelectedKind] = useState(
    experiencesData.length > 0 ? 'Experience' : 'Education'
  );
  const [swapCount, setSwapCount] = useState(0);

  const selectedEntry =
    selectedKind === 'Education'
      ? educationsData.find((e) => e.id === selectedId) || educationsData[0]
      : experiencesData.find((e) => e.id === selectedId) || experiencesData[0];

  function handleSelect(kind, id) {
    if (kind === selectedKind && id === selectedId) return;
    setSelectedKind(kind);
    setSelectedId(id);
    setSwapCount((c) => c + 1);
  }

  return (
    <div className={`${animClass} page-inner`}>
      <PageTopBar
        onBackHome={() => onNavigate('home')}
        eyebrow="EXPERIENCE & EDUCATION"
      />

      <div className="experience-view__grid">
        <div className="experience-view__lists">
          <JourneyListWindow
            heading="Experience"
            countLabel={`${experiencesData.length} ${experiencesData.length === 1 ? 'role' : 'roles'}`}
            items={experiencesData}
            variant="experience"
            activeId={selectedKind === 'Experience' ? selectedEntry?.id : null}
            getTitle={(item) => item.companyName}
            onSelect={(id) => handleSelect('Experience', id)}
          />

          <JourneyListWindow
            heading="Education"
            countLabel={`${educationsData.length} ${educationsData.length === 1 ? 'entry' : 'entries'}`}
            items={educationsData}
            variant="education"
            activeId={selectedKind === 'Education' ? selectedEntry?.id : null}
            getTitle={(item) => item.schoolName}
            onSelect={(id) => handleSelect('Education', id)}
          />
        </div>

        {selectedEntry && (
          <JourneyDetailWindow
            key={`${selectedKind}-${selectedEntry.id}-${swapCount}`}
            entry={selectedEntry}
            kind={selectedKind}
            animate={swapCount > 0}
            onViewWorks={() => onNavigate('works')}
          />
        )}
      </div>
    </div>
  );
}
