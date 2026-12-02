import { useEffect, useMemo, useState } from 'react';
import {
  createInitialGame,
  finishHackersTurn,
  getCorporationPieceAt,
  getLegalCorporationMoves,
  moveCorporation,
  passCorporation,
  placeHacker,
  type GameState,
  type Point,
  type Square,
} from '@zero-checkers/engine';
import { TopBar } from './components/TopBar';
import { Board } from './components/Board';
import { EventLog, StatusPanel, SurroundPanel } from './components/SideRail';
import { HelpModal } from './components/HelpModal';
import { GameOver } from './components/GameOver';
import { LangContext, translate, type Lang } from './i18n';

export default function App() {
  const [lang, setLang] = useState<Lang>(() => localStorage.getItem('zero-checkers.lang') === 'ru' ? 'ru' : 'en');
  const [game, setGame] = useState<GameState>(createInitialGame);
  const [selectedPiece, setSelectedPiece] = useState<number | null>(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const t = (key: Parameters<typeof translate>[1], params?: Parameters<typeof translate>[2]) => translate(lang, key, params);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = 'Zero Checkers';
    localStorage.setItem('zero-checkers.lang', lang);
  }, [lang]);

  const legalMoves = useMemo(
    () => selectedPiece === null ? [] : getLegalCorporationMoves(game, selectedPiece),
    [game, selectedPiece],
  );
  const allCorporationMoves = useMemo(() => getLegalCorporationMoves(game), [game]);
  const acting = game.victory ? game.victory.winner : game.currentSide;

  const reset = () => {
    setGame(createInitialGame());
    setSelectedPiece(null);
    setNotice(null);
    setHelpOpen(false);
  };

  const deploy = (point: Point) => {
    try {
      setGame(placeHacker(game, point));
      setNotice(null);
    } catch {
      setNotice(t('error.unavailable'));
    }
  };

  const finishDeployment = () => {
    try {
      setGame(finishHackersTurn(game));
      setSelectedPiece(null);
      setNotice(null);
    } catch {
      setNotice(t('error.unavailable'));
    }
  };

  const maneuver = (square: Square) => {
    if (game.currentSide !== 'corporation' || game.victory) return;
    const piece = getCorporationPieceAt(game, square);
    if (piece) {
      if (game.chainPiece !== null && game.chainPiece !== piece.id) {
        setNotice(t('notice.chain', { id: game.chainPiece }));
        return;
      }
      setSelectedPiece(game.chainPiece === null && selectedPiece === piece.id ? null : piece.id);
      setNotice(null);
      return;
    }
    if (selectedPiece === null) {
      setNotice(t('notice.selectFirst'));
      return;
    }
    const move = legalMoves.find((candidate) => candidate.to.row === square.row && candidate.to.col === square.col);
    if (!move) {
      setNotice(t(game.chainPiece !== null ? 'notice.captureDestination' : 'notice.destination'));
      return;
    }
    try {
      const next = moveCorporation(game, selectedPiece, square);
      setGame(next);
      setSelectedPiece(next.chainPiece);
      setNotice(null);
    } catch {
      setNotice(t('error.unavailable'));
    }
  };

  const pass = () => {
    try {
      setGame(passCorporation(game));
      setSelectedPiece(null);
      setNotice(null);
    } catch {
      setNotice(t('error.unavailable'));
    }
  };

  const heading = game.currentSide === 'hackers'
    ? t('command.hackersTitle')
    : game.chainPiece !== null
      ? t('command.corporationChainTitle', { id: game.chainPiece })
      : t('command.corporationTitle');
  const instruction = game.currentSide === 'hackers'
    ? game.placements === 2
      ? t('command.deploymentComplete')
      : t(game.placements === 1 ? 'command.deployOne' : 'command.deployTwo')
    : game.chainPiece !== null
      ? t('command.chainOnly')
      : allCorporationMoves.length === 0
        ? t('command.noMoves')
        : t('command.select');

  return (
    <LangContext.Provider value={lang}>
      <div className="app">
        <TopBar game={game} lang={lang} onLang={setLang} onHelp={() => setHelpOpen(true)} onReset={reset} />
        <main className="main">
          <div className="command-head">
            <div>
              <span className="eyebrow">{t('command.active')}</span>
              <h1 className={`acting-title ${acting}`}>{heading}</h1>
            </div>
            <p>{instruction}</p>
            <div className={`turn-badge ${acting}`}>
              <span>{t(game.currentSide === 'hackers' ? 'command.deployment' : 'command.maneuver')}</span>
              <strong>{game.currentSide === 'hackers'
                ? `${game.placements}/2`
                : t('command.units', { count: game.corporationPieces.length })}</strong>
            </div>
          </div>

          {notice && <div className="notice" role="alert">{notice}</div>}

          <div className="game-layout">
            <section className="board-panel" aria-label={t('board.label')}>
              <div className="board-frame">
                <span className="corner corner-tl" /><span className="corner corner-tr" />
                <span className="corner corner-bl" /><span className="corner corner-br" />
                <Board
                  game={game}
                  selectedPiece={selectedPiece}
                  legalMoves={legalMoves}
                  onPoint={deploy}
                  onSquare={maneuver}
                />
              </div>
              <div className="board-legend">
                <span><i className="legend-unit corporation" />{t('board.corporationLegend')}</span>
                <span><i className="legend-unit hackers" />{t('board.hackersLegend')}</span>
                <span><i className="legend-node" />{t('board.intersection')}</span>
                <span className="board-mode">{t('board.mode')}</span>
              </div>
            </section>

            <aside className="rail">
              <StatusPanel game={game} />
              <SurroundPanel game={game} />
              <EventLog game={game} />
            </aside>
          </div>
        </main>

        <footer className="action-bar">
          <div className="protocol-copy">
            <span className="eyebrow">{t('protocol.title')}</span>
            <strong>{t(game.currentSide === 'hackers' ? 'protocol.hackers' : 'protocol.corporation')}</strong>
          </div>
          <div className="objective-copy">
            <span className="corporation">{t('objective.corporation')}</span>
            <span className="hackers">{t('objective.hackers')}</span>
          </div>
          <div className="action-buttons">
            {game.currentSide === 'corporation' && selectedPiece !== null && game.chainPiece === null && !game.victory && (
              <button className="ghost-btn" onClick={() => setSelectedPiece(null)}>{t('action.cancel')}</button>
            )}
            {game.currentSide === 'corporation' && allCorporationMoves.length === 0 && !game.victory && (
              <button className="submit-btn" onClick={pass}>{t('action.pass')}</button>
            )}
            {game.currentSide === 'hackers' && !game.victory && (
              <button className="submit-btn" data-testid="end-hackers-turn" onClick={finishDeployment} disabled={game.placements !== 2}>
                {t('action.end')}
              </button>
            )}
          </div>
        </footer>

        {helpOpen && <HelpModal onClose={() => setHelpOpen(false)} />}
        {game.victory && <GameOver game={game} onRematch={reset} />}
      </div>
    </LangContext.Provider>
  );
}
