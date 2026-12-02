import { useEffect, useRef } from 'react';
import { useT } from '../i18n';

export function HelpModal({ onClose }: { onClose: () => void }) {
  const t = useT();
  const dialogRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<Element | null>(null);

  useEffect(() => {
    restoreRef.current = document.activeElement;
    const dialog = dialogRef.current;
    const focusables = () => Array.from(
      dialog?.querySelectorAll<HTMLElement>('button, [href], [tabindex]:not([tabindex="-1"])') ?? [],
    ).filter((element) => !element.hasAttribute('disabled'));
    focusables()[0]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.removeEventListener('keydown', onKeyDown, true);
      (restoreRef.current as HTMLElement | null)?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal rules-modal" role="dialog" aria-modal="true" aria-labelledby="rules-title" ref={dialogRef} onClick={(event) => event.stopPropagation()}>
        <div className="modal-head">
          <div>
            <span className="eyebrow">{t('help.fieldManual')}</span>
            <h2 id="rules-title">{t('help.title')}</h2>
          </div>
          <button className="ghost-btn" onClick={onClose}>{t('help.close')}</button>
        </div>
        <div className="modal-body">
          <p className="rules-intro">{t('help.intro')}</p>
          <div className="rules-grid">
            <section className="rules-side hackers">
              <span className="eyebrow">{t('help.hackersMeta')}</span>
              <h3>{t('help.hackersTitle')}</h3>
              <ol>
                <li>{t('help.hackers1')}</li>
                <li>{t('help.hackers2')}</li>
                <li>{t('help.hackers3')}</li>
              </ol>
              <p><strong>{t('help.hackersWin')}</strong></p>
            </section>
            <section className="rules-side corporation">
              <span className="eyebrow">{t('help.corporationMeta')}</span>
              <h3>{t('help.corporationTitle')}</h3>
              <ol>
                <li>{t('help.corporation1')}</li>
                <li>{t('help.corporation2')}</li>
                <li>{t('help.corporation3')}</li>
              </ol>
              <p><strong>{t('help.corporationWin')}</strong></p>
            </section>
          </div>
          <section className="rules-details">
            <h3>{t('help.rulingsTitle')}</h3>
            <ul>
              <li>{t('help.rule1')}</li>
              <li>{t('help.rule2')}</li>
              <li>{t('help.rule3')}</li>
              <li>{t('help.rule4')}</li>
              <li>{t('help.rule5')}</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
