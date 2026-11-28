import { useState } from 'react';
import './ProjectMediaFrame.css';

export default function ProjectMediaFrame({ img, title, tall = false }) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(img) && !failed;

  return (
    <div className={`project-mat project-media-frame ${tall ? 'project-media-frame--tall' : ''}`}>
      {showImage ? (
        <img
          src={img}
          alt={`${title} preview`}
          onError={() => setFailed(true)}
          className="project-media-frame__img"
        />
      ) : (
        <div className="project-media-frame__fallback">
          <div className="font-editorial project-media-frame__title">{title}</div>
          <div className="font-tech project-media-frame__caption">Code &amp; Systems Project</div>
        </div>
      )}
    </div>
  );
}
