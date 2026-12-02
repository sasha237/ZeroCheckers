import type { KeyboardEvent } from 'react';
import {
  BOARD_SIZE,
  POINT_SIZE,
  countOccupiedCorners,
  formatPoint,
  formatSquare,
  getCorporationPieceAt,
  getSquareCorners,
  isHackerAt,
  pointKey,
  type CorporationMove,
  type GameState,
  type Point,
  type Square,
} from '@zero-checkers/engine';
import { useT } from '../i18n';

const ORIGIN = 48;
const CELL = 78;
const BOARD_END = ORIGIN + CELL * BOARD_SIZE;

function activateWithKeyboard(event: KeyboardEvent<SVGGElement>, action: () => void) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    action();
  }
}

interface BoardProps {
  game: GameState;
  selectedPiece: number | null;
  legalMoves: CorporationMove[];
  onPoint: (point: Point) => void;
  onSquare: (square: Square) => void;
}

export function Board({ game, selectedPiece, legalMoves, onPoint, onSquare }: BoardProps) {
  const t = useT();
  const deploying = game.currentSide === 'hackers' && !game.victory && game.placements < 2;
  const maneuvering = game.currentSide === 'corporation' && !game.victory;
  const squares = Array.from({ length: BOARD_SIZE * BOARD_SIZE }, (_, index) => ({
    row: Math.floor(index / BOARD_SIZE),
    col: index % BOARD_SIZE,
  }));
  const points = Array.from({ length: POINT_SIZE * POINT_SIZE }, (_, index) => ({
    row: Math.floor(index / POINT_SIZE),
    col: index % POINT_SIZE,
  }));

  return (
    <svg className="game-board" viewBox="0 0 720 720" role="group" aria-label={t('board.label')}>
      <defs>
        <radialGradient id="corporation-core" cx="35%" cy="28%">
          <stop offset="0%" stopColor="#d9fffa" />
          <stop offset="32%" stopColor="#2dd4bf" />
          <stop offset="100%" stopColor="#0b615e" />
        </radialGradient>
        <radialGradient id="hackers-core" cx="35%" cy="28%">
          <stop offset="0%" stopColor="#ffe0dc" />
          <stop offset="35%" stopColor="#f87171" />
          <stop offset="100%" stopColor="#7f2935" />
        </radialGradient>
      </defs>

      <rect className="board-backing" x="28" y="28" width="664" height="664" rx="10" />
      {squares.map((square) => {
        const piece = getCorporationPieceAt(game, square);
        const destination = legalMoves.find((move) => move.to.row === square.row && move.to.col === square.col);
        const actionable = maneuvering && (Boolean(piece) || Boolean(destination));
        const classes = [
          'board-square',
          (square.row + square.col) % 2 === 0 ? 'light' : 'dark',
          destination ? 'destination' : '',
          destination?.capture ? 'capture-destination' : '',
        ].filter(Boolean).join(' ');
        return (
          <g
            key={pointKey(square)}
            className={actionable ? 'square-control actionable' : 'square-control'}
            role={actionable ? 'button' : undefined}
            tabIndex={actionable ? 0 : -1}
            aria-label={piece
              ? t('board.corporationAt', { id: piece.id, square: formatSquare(square) })
              : t('board.square', { square: formatSquare(square) })}
            data-testid={`square-${square.row}-${square.col}`}
            onClick={() => maneuvering && onSquare(square)}
            onKeyDown={(event) => actionable && activateWithKeyboard(event, () => onSquare(square))}
          >
            <rect
              className={classes}
              x={ORIGIN + square.col * CELL}
              y={ORIGIN + square.row * CELL}
              width={CELL}
              height={CELL}
            />
            {destination && (
              <circle
                className={destination.capture ? 'move-marker capture' : 'move-marker'}
                cx={ORIGIN + (square.col + 0.5) * CELL}
                cy={ORIGIN + (square.row + 0.5) * CELL}
                r="29"
              />
            )}
          </g>
        );
      })}

      <rect className="board-outline" x={ORIGIN} y={ORIGIN} width={BOARD_END - ORIGIN} height={BOARD_END - ORIGIN} />
      {Array.from({ length: BOARD_SIZE }, (_, index) => (
        <g key={`labels-${index}`} className="axis-labels">
          <text x={ORIGIN + (index + 0.5) * CELL} y="39">{String.fromCharCode(65 + index)}</text>
          <text x="25" y={ORIGIN + (index + 0.5) * CELL + 4}>{index + 1}</text>
        </g>
      ))}

      {points.map((point) => {
        const occupied = isHackerAt(game, point);
        const x = ORIGIN + point.col * CELL;
        const y = ORIGIN + point.row * CELL;
        if (occupied) {
          return (
            <g key={pointKey(point)} className="hackers-piece" data-testid={`hacker-${point.row}-${point.col}`}>
              <circle className="hackers-halo" cx={x} cy={y} r="17" />
              <rect x={x - 9} y={y - 9} width="18" height="18" rx="2" transform={`rotate(45 ${x} ${y})`} />
              <circle cx={x} cy={y} r="3" />
            </g>
          );
        }
        return (
          <g
            key={pointKey(point)}
            className={deploying ? 'intersection actionable' : 'intersection'}
            role={deploying ? 'button' : undefined}
            tabIndex={deploying ? 0 : -1}
            aria-label={t('board.deploy', { point: formatPoint(point) })}
            data-testid={`point-${point.row}-${point.col}`}
            onClick={() => deploying && onPoint(point)}
            onKeyDown={(event) => deploying && activateWithKeyboard(event, () => onPoint(point))}
          >
            <circle className="intersection-hit" cx={x} cy={y} r="22" />
            <circle className="intersection-dot" cx={x} cy={y} r="4" />
          </g>
        );
      })}

      {game.corporationPieces.map((piece) => {
        const x = ORIGIN + (piece.position.col + 0.5) * CELL;
        const y = ORIGIN + (piece.position.row + 0.5) * CELL;
        const corners = getSquareCorners(piece.position).length;
        const occupied = countOccupiedCorners(game, piece.position);
        const selected = selectedPiece === piece.id;
        const critical = corners - occupied === 1;
        return (
          <g
            key={piece.id}
            className={`corporation-piece ${selected ? 'selected' : ''} ${critical ? 'critical' : ''}`}
            data-testid={`corporation-piece-${piece.id}`}
            pointerEvents="none"
          >
            {selected && <circle className="selection-ring" cx={x} cy={y} r="34" />}
            <circle className="corporation-halo" cx={x} cy={y} r="28" />
            <circle className="corporation-core" cx={x} cy={y} r="23" />
            <circle className="corporation-inset" cx={x} cy={y} r="15" />
            <text x={x} y={y + 5}>{piece.id}</text>
          </g>
        );
      })}
    </svg>
  );
}
