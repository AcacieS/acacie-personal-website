export default function FormattedText({ text }) {
  if (!text) return null;
  const parts = String(text).split('**');
  return (
    <>
      {parts.map((part, idx) =>
        idx % 2 === 1 ? <strong key={idx}>{part}</strong> : part
      )}
    </>
  );
}
