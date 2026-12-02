export const BOARD_SIZE = 8;
export const POINT_SIZE = 9;
export const TOTAL_HACKERS = 66;
export const MAX_ROUNDS = 33;

export type Side = 'corporation' | 'hackers';
export type TranslationParams = Record<string, string | number>;

export interface Square {
  row: number;
  col: number;
}

export interface Point {
  row: number;
  col: number;
}

export interface CorporationPiece {
  id: number;
  position: Square;
}

export interface CorporationMove {
  pieceId: number;
  from: Square;
  to: Square;
  capture: Point | null;
}

export type VictoryReason = 'corporation-eliminated' | 'hackers-cleared' | 'supply-exhausted';

export interface Victory {
  winner: Side;
  reason: VictoryReason;
}

export type GameEventCode =
  | 'start'
  | 'deploy'
  | 'surround'
  | 'hackersVictory'
  | 'survival'
  | 'jump'
  | 'clear'
  | 'chain'
  | 'move'
  | 'pass';

export interface GameEvent {
  id: number;
  round: number;
  side: Side | 'system';
  code: GameEventCode;
  params: TranslationParams;
  capture: boolean;
}

export interface GameState {
  corporationPieces: CorporationPiece[];
  hackers: Point[];
  supply: number;
  currentSide: Side;
  round: number;
  placements: number;
  chainPiece: number | null;
  victory: Victory | null;
  events: GameEvent[];
  nextEventId: number;
}
