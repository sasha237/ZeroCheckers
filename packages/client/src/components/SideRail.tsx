import {
  TOTAL_HACKERS,
  countOccupiedCorners,
  formatSquare,
  getSquareCorners,
  type GameState,
} from '@zero-checkers/engine';
import { useT, type TKey } from '../i18n';

export function StatusPanel({ game }: { game: GameState }) {
  const t = useT();
  const deployed = TOTAL_HACKERS - game.supply;
  const captured = deployed - game.hackers.length;
  const supplyPercent = (game.supply / TOTAL_HACKERS) * 100;

  return (
    <section className="rail-section">
      <h3>{t('status.field')}</h3>
      <div className="status-pair">
        <div className="force-stat corporation">
          <span>{t('status.corporationUnits')}</span>
          <strong>{game.corporationPieces.length}<small> / 6</small></strong>
        </div>
        <div className="force-stat hackers">
          <span>{t('status.hackersActive')}</span>
          <strong>{game.hackers.length}<small> / {deployed}</small></strong>
        </div>
      </div>
      <div className="supply-head">
        <span>{t('status.reserve')}</span>
        <strong>{game.supply}</strong>
      </div>
      <div className="supply-track" aria-label={t('status.remaining', { count: game.supply })}>
        <span style={{ width: `${supplyPercent}%` }} />
      </div>
      <div className="supply-scale">
        <span>{t('status.deployed', { count: deployed })}</span>
        <span>{t('status.captured', { count: captured })}</span>
      </div>
    </section>
  );
}

export function SurroundPanel({ game }: { game: GameState }) {
  const t = useT();
  return (
    <section className="rail-section surround-section">
      <h3>{t('surround.title')}</h3>
      <div className="surround-list">
        {game.corporationPieces.map((piece) => {
          const occupied = countOccupiedCorners(game, piece.position);
          const total = getSquareCorners(piece.position).length;
          const remaining = total - occupied;
          const level = remaining === 1 ? 'critical' : remaining === 2 ? 'watch' : 'safe';
          return (
            <div className={`surround-row ${level}`} key={piece.id}>
              <span className="unit-label">U{piece.id} <small>{formatSquare(piece.position)}</small></span>
              <div className="corner-pips" aria-label={t('surround.corners', { occupied, total })}>
                {Array.from({ length: total }, (_, index) => <i key={index} className={index < occupied ? 'occupied' : ''} />)}
              </div>
              <strong>{occupied}/{total}</strong>
            </div>
          );
        })}
      </div>
      <p className="monitor-note">{t('surround.edge')}</p>
    </section>
  );
}

export function EventLog({ game }: { game: GameState }) {
  const t = useT();
  return (
    <section className="rail-section events">
      <h3>{t('events.title')}</h3>
      <ol className="feed" aria-live="polite">
        {[...game.events].reverse().map((event) => (
          <li key={event.id} className={`feed-item ${event.side} ${event.capture ? 'capture' : ''}`}>
            <span className="feed-turn">{t('events.round', { round: event.round })}</span>
            <span>{t(`event.${event.code}` as TKey, event.params)}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
