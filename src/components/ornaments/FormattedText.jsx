import { Fragment } from 'react';

export default function FormattedText({ text }) {
  if (!text) return null;
  const lines = String(text).split('\n');

  return (
    <>
      {lines.map((line, lineIdx) => {
        const parts = line.split('**');
        return (
          <Fragment key={lineIdx}>
            {parts.map((part, partIdx) =>
              partIdx % 2 === 1 ? <strong key={partIdx}>{part}</strong> : part
            )}
            {lineIdx < lines.length - 1 && <br />}
          </Fragment>
        );
      })}
    </>
  );
}
