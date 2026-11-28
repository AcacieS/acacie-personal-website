import './FolioFooter.css';

export default function FolioFooter({ quote, location }) {
  return (
    <footer className="folio-footer cold-press-paper">
      <span className="font-editorial folio-footer__quote">“{quote}”</span>
      <span className="font-tech folio-footer__location">{location}</span>
    </footer>
  );
}
