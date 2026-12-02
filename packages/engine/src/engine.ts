import {
  BOARD_SIZE,
  MAX_ROUNDS,
  POINT_SIZE,
  TOTAL_HACKERS,
  type GameEventCode,
  type GameState,
  type Point,
  type Side,
  type Square,
  type CorporationMove,
  type CorporationPiece,
  type TranslationParams,
} from './types.js';

const DIRECTIONS = [
  [-1, -1],
  [-1, 1],
  [1, -1],
  [1, 1],
] as const;

const FILES = 'ABCDEFGHI';

export function pointKey(point: Point): string {
  return `${point.row}:${point.col}`;
}

export function sameSquare(a: Square, b: Square): boolean {
  return a.row === b.row && a.col === b.col;
}

export function formatSquare(square: Square): string {
  return `${FILES[square.col]}${square.row + 1}`;
}

export function formatPoint(point: Point): string {
  return `${FILES[point.col]}${point.row + 1}`;
}

function isSquareOnBoard(square: Square): boolean {
  return square.row >= 0 && square.row < BOARD_SIZE && square.col >= 0 && square.col < BOARD_SIZE;
}

function isPointOnBoard(point: Point): boolean {
  return point.row >= 0 && point.row < POINT_SIZE && point.col >= 0 && point.col < POINT_SIZE;
}

export function isHackerAt(game: GameState, point: Point): boolean {
  return game.hackers.some((piece) => pointKey(piece) === pointKey(point));
}

export function getCorporationPieceAt(game: GameState, square: Square): CorporationPiece | undefined {
  return game.corporationPieces.find((piece) => sameSquare(piece.position, square));
}

export function getSquareCorners(square: Square): Point[] {
  if (!isSquareOnBoard(square)) throw new Error('Square is outside the board.');
  return [
    { row: square.row, col: square.col },
    { row: square.row, col: square.col + 1 },
    { row: square.row + 1, col: square.col },
    { row: square.row + 1, col: square.col + 1 },
  ];
}

export function countOccupiedCorners(game: GameState, square: Square): number {
  return getSquareCorners(square).filter((point) => isHackerAt(game, point)).length;
}

export function createInitialGame(): GameState {
  const startingSquares: Square[] = [
    { row: 2, col: 4 },
    { row: 3, col: 3 },
    { row: 3, col: 5 },
    { row: 4, col: 2 },
    { row: 4, col: 4 },
    { row: 5, col: 3 },
  ];
  return {
    corporationPieces: startingSquares.map((position, index) => ({ id: index + 1, position })),
    hackers: [],
    supply: TOTAL_HACKERS,
    currentSide: 'hackers',
    round: 1,
    placements: 0,
    chainPiece: null,
    victory: null,
    nextEventId: 2,
    events: [
      {
        id: 1,
        round: 1,
        side: 'system',
        code: 'start',
        params: {},
        capture: false,
      },
    ],
  };
}

function copyGame(game: GameState): GameState {
  return {
    ...game,
    corporationPieces: game.corporationPieces.map((piece) => ({ ...piece, position: { ...piece.position } })),
    hackers: game.hackers.map((point) => ({ ...point })),
    victory: game.victory ? { ...game.victory } : null,
    events: [...game.events],
  };
}

function emit(
  game: GameState,
  side: Side | 'system',
  code: GameEventCode,
  params: TranslationParams = {},
  capture = false,
): void {
  game.events.push({ id: game.nextEventId, round: game.round, side, code, params, capture });
  game.nextEventId += 1;
}

function sharedCorner(from: Square, to: Square): Point {
  return {
    row: from.row + Math.max(to.row - from.row, 0),
    col: from.col + Math.max(to.col - from.col, 0),
  };
}

export function getLegalCorporationMoves(game: GameState, pieceId?: number): CorporationMove[] {
  if (game.currentSide !== 'corporation' || game.victory) return [];
  const pieces = game.corporationPieces.filter((piece) => {
    if (pieceId !== undefined && piece.id !== pieceId) return false;
    return game.chainPiece === null || game.chainPiece === piece.id;
  });
  const moves: CorporationMove[] = [];

  for (const piece of pieces) {
    for (const [rowDelta, colDelta] of DIRECTIONS) {
      const to = { row: piece.position.row + rowDelta, col: piece.position.col + colDelta };
      if (!isSquareOnBoard(to) || getCorporationPieceAt(game, to)) continue;
      const corner = sharedCorner(piece.position, to);
      const capture = isHackerAt(game, corner) ? corner : null;
      if (game.chainPiece !== null && !capture) continue;
      moves.push({ pieceId: piece.id, from: { ...piece.position }, to, capture });
    }
  }
  return moves;
}

export function placeHacker(game: GameState, point: Point): GameState {
  if (game.victory) throw new Error('The game is over.');
  if (game.currentSide !== 'hackers') throw new Error('It is not the Hackers turn.');
  if (game.placements >= 2) throw new Error('Both pieces are deployed. End the Hackers turn.');
  if (game.supply <= 0) throw new Error('The Hacker supply is empty.');
  if (!isPointOnBoard(point)) throw new Error('Intersection is outside the board.');
  if (isHackerAt(game, point)) throw new Error('That intersection is already occupied.');

  const next = copyGame(game);
  next.hackers.push({ ...point });
  next.supply -= 1;
  next.placements += 1;
  emit(next, 'hackers', 'deploy', { point: formatPoint(point), placed: next.placements });

  const captured = next.corporationPieces.filter((piece) =>
    getSquareCorners(piece.position).every((corner) => isHackerAt(next, corner)),
  );
  if (captured.length > 0) {
    const capturedIds = new Set(captured.map((piece) => piece.id));
    next.corporationPieces = next.corporationPieces.filter((piece) => !capturedIds.has(piece.id));
    for (const piece of captured) {
      emit(next, 'hackers', 'surround', { id: piece.id, square: formatSquare(piece.position) }, true);
    }
  }
  if (next.corporationPieces.length === 0) {
    next.victory = { winner: 'hackers', reason: 'corporation-eliminated' };
    next.chainPiece = null;
    emit(next, 'hackers', 'hackersVictory', {}, true);
  }
  return next;
}

export function finishHackersTurn(game: GameState): GameState {
  if (game.victory) throw new Error('The game is over.');
  if (game.currentSide !== 'hackers') throw new Error('It is not the Hackers turn.');
  if (game.placements !== 2) throw new Error('Deploy exactly two pieces before ending the turn.');

  const next = copyGame(game);
  if (next.supply === 0) {
    next.victory = { winner: 'corporation', reason: 'supply-exhausted' };
    emit(next, 'corporation', 'survival', { count: TOTAL_HACKERS });
    return next;
  }
  next.currentSide = 'corporation';
  next.chainPiece = null;
  return next;
}

function finishCorporationTurn(game: GameState): void {
  game.currentSide = 'hackers';
  game.placements = 0;
  game.chainPiece = null;
  game.round += 1;
}

export function moveCorporation(game: GameState, pieceId: number, destination: Square): GameState {
  if (game.victory) throw new Error('The game is over.');
  if (game.currentSide !== 'corporation') throw new Error('It is not the Corporation turn.');
  const move = getLegalCorporationMoves(game, pieceId).find((candidate) => sameSquare(candidate.to, destination));
  if (!move) throw new Error('That Corporation move is not legal.');

  const next = copyGame(game);
  const piece = next.corporationPieces.find((candidate) => candidate.id === pieceId)!;
  piece.position = { ...destination };

  if (move.capture) {
    next.hackers = next.hackers.filter((point) => pointKey(point) !== pointKey(move.capture!));
    emit(next, 'corporation', 'jump', {
      id: pieceId,
      point: formatPoint(move.capture),
      square: formatSquare(destination),
    }, true);
    if (next.hackers.length === 0) {
      next.victory = { winner: 'corporation', reason: 'hackers-cleared' };
      next.chainPiece = null;
      emit(next, 'corporation', 'clear', {}, true);
      return next;
    }

    next.chainPiece = pieceId;
    const continuation = getLegalCorporationMoves(next, pieceId).filter((candidate) => candidate.capture !== null);
    if (continuation.length > 0) {
      emit(next, 'corporation', 'chain', { id: pieceId });
      return next;
    }
  } else {
    emit(next, 'corporation', 'move', {
      id: pieceId,
      from: formatSquare(move.from),
      to: formatSquare(destination),
    });
  }

  finishCorporationTurn(next);
  return next;
}

export function passCorporation(game: GameState): GameState {
  if (game.victory) throw new Error('The game is over.');
  if (game.currentSide !== 'corporation') throw new Error('It is not the Corporation turn.');
  if (getLegalCorporationMoves(game).length > 0) throw new Error('The Corporation has a legal move and cannot pass.');

  const next = copyGame(game);
  emit(next, 'corporation', 'pass');
  finishCorporationTurn(next);
  if (next.round > MAX_ROUNDS) throw new Error('Round limit exceeded without a victory.');
  return next;
}
