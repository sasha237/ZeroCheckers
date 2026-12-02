import { useEffect, useRef } from 'react';
import { TOTAL_HACKERS, type GameState } from '@zero-checkers/engine';
import { useT, type TKey } from '../i18n';

export function GameOver({ game, onRematch }: { game: GameState; onRematch: () => void }) {
  const t = useT();
  const buttonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => buttonRef.current?.focus(), []);
  if (!game.victory) return null;
  const { winner, reason } = game.victory;
  const deployed = TOTAL_HACKERS - game.supply;

  return (
    <div className="modal-backdrop gameover-backdrop">
      <div className={`over-card ${winner}`} role="dialog" aria-modal="true" aria-labelledby="victory-title">
        <span className="eyebrow">{t('over.complete', { round: game.round })}</span>
        <h2 id="victory-title" className="winner-banner">
          {t(winner === 'corporation' ? 'over.corporationTitle' : 'over.hackersTitle')}
        </h2>
        <p className="victory-reason">{t(`over.reason.${reason}` as TKey)}</p>
        <div className="final-stats">
          <div><span>{t('over.corporationSurvivors')}</span><strong>{game.corporationPieces.length}</strong></div>
          <div><span>{t('over.hackersDeployed')}</span><strong>{deployed}</strong></div>
          <div><span>{t('over.hackersActive')}</span><strong>{game.hackers.length}</strong></div>
          <div><span>{t('over.rounds')}</span><strong>{game.round}</strong></div>
        </div>
        <button ref={buttonRef} className="submit-btn big" onClick={onRematch}>{t('over.playAgain')}</button>
      </div>
    </div>
  );
}
