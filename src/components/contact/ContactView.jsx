import { useState } from 'react';
import siteConfig from '@src/data/siteConfig.json';
import contactsData from '@src/data/contacts.json';
import PageTopBar from '../layout/PageTopBar';
import ContactChannelsList from './ContactChannelsList';
import ContactDetailPanel from './ContactDetailPanel';
import './ContactView.css';

export default function ContactView({ animClass, onNavigate }) {
  const [activeId, setActiveId] = useState(contactsData[0]?.id || 'Mail');
  const [copied, setCopied] = useState(false);
  const [swapCount, setSwapCount] = useState(0);

  const selected = contactsData.find((c) => c.id === activeId) || contactsData[0];
  const { contact } = siteConfig;

  function handleSelect(id) {
    if (id === activeId) return;
    setActiveId(id);
    setCopied(false);
    setSwapCount((c) => c + 1);
  }

  function handleCopy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(true);
  }

  return (
    <div className={`${animClass} page-inner--narrow`}>
      <PageTopBar
        onBackHome={() => onNavigate('home')}
        eyebrow="CORRESPONDENCE & LINKS"
      />

      <section className="an-window cold-press-paper contact-card">
        <div className="contact-card__banner">
          <div className="font-tech contact-card__eyebrow">
            {contact.eyebrow || 'Correspondence'}
          </div>
          <h2 className="font-editorial contact-card__heading">{contact.heading}</h2>
        </div>

        <div className="contact-card__body">
          <ContactChannelsList
            channels={contactsData}
            activeId={selected?.id}
            onSelect={handleSelect}
          />

          {selected && (
            <ContactDetailPanel
              key={`${selected.id}-${swapCount}`}
              channel={selected}
              copied={copied}
              animate={swapCount > 0}
              onCopy={handleCopy}
            />
          )}
        </div>
      </section>
    </div>
  );
}
