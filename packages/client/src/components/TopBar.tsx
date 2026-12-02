import { MAX_ROUNDS, type GameState } from '@zero-checkers/engine';
import { useT, type Lang } from '../i18n';

interface TopBarProps {
  game: GameState;
  lang: Lang;
  onLang: (lang: Lang) => void;
  onHelp: () => void;
  onReset: () => void;
}

export function TopBar({ game, lang, onLang, onHelp, onReset }: TopBarProps) {
  const t = useT();
  const phase = game.victory
    ? t('topbar.complete')
    : game.currentSide === 'hackers'
      ? t('topbar.hackersTurn', { placed: game.placements })
      : game.chainPiece !== null
        ? t('topbar.chain')
        : t('topbar.corporationTurn');

  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-dot" />
        <div>
          <div className="neon-logo">{t('app.title')}</div>
          <div className="brand-sub">{t('brand.subtitle')}</div>
        </div>
      </div>
      <div className="topbar-center">
        <span className={`phase-indicator ${game.victory ? game.victory.winner : game.currentSide}`} data-testid="turn-indicator">
          {phase}
        </span>
        <span className="turn-tracker">{t('topbar.round', { round: game.round, max: MAX_ROUNDS })}</span>
      </div>
      <div className="topbar-actions">
        <button className="ghost-btn" onClick={onHelp}>{t('topbar.rules')}</button>
        <div className="lang-switch" role="group" aria-label={t('topbar.language')}>
          <button className={lang === 'en' ? 'active' : ''} aria-pressed={lang === 'en'} onClick={() => onLang('en')}>EN</button>
          <button className={lang === 'ru' ? 'active' : ''} aria-pressed={lang === 'ru'} onClick={() => onLang('ru')}>РУ</button>
        </div>
        <button className="ghost-btn" onClick={onReset}>{t('topbar.newGame')}</button>
      </div>
    </header>
  );
}
