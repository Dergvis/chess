/**
 * Fast board for the engine search (0x88 layout, same square numbering as chess.js:
 * a8 = 0 ... h1 = 119). Only the search uses it; rules in the UI stay on chess.js.
 *
 * Rules mirror chess.js 1.x where they influence search results: legal moves,
 * check/mate/stalemate, fifty-move rule, insufficient material and threefold
 * repetition (positions counted along the current line, starting from the root).
 */
export const PAWN = 1, KNIGHT = 2, BISHOP = 3, ROOK = 4, QUEEN = 5, KING = 6;
const WHITE = 0, BLACK = 8;
export const PIECE_VALUE = [0, 100, 320, 335, 500, 900, 20000];
const TYPE_CHAR = ['', 'p', 'n', 'b', 'r', 'q', 'k'];

const KNIGHT_OFFSETS = [-18, -33, -31, -14, 18, 33, 31, 14];
const BISHOP_OFFSETS = [-17, -15, 17, 15];
const ROOK_OFFSETS = [-16, 1, 16, -1];
const KING_OFFSETS = [-17, -16, -15, 1, 17, 16, 15, -1];
const PROMOTIONS = [QUEEN, ROOK, BISHOP, KNIGHT];

// Move encoding: from | to << 7 | promotion << 14 | flags << 17
export const F_CAPTURE = 1, F_EP = 2, F_BIG_PAWN = 4, F_KSIDE = 8, F_QSIDE = 16;
const encode = (from: number, to: number, promo: number, flags: number) =>
  from | (to << 7) | (promo << 14) | (flags << 17);
export const moveFrom = (m: number) => m & 127;
export const moveTo = (m: number) => (m >> 7) & 127;
export const movePromo = (m: number) => (m >> 14) & 7;
export const moveFlags = (m: number) => m >> 17;

const SQ_A1 = 112, SQ_E1 = 116, SQ_H1 = 119, SQ_A8 = 0, SQ_E8 = 4, SQ_H8 = 7;
const W_KSIDE = 1, W_QSIDE = 2, B_KSIDE = 4, B_QSIDE = 8;
const CASTLE_MASK = new Int8Array(128).fill(15);
CASTLE_MASK[SQ_E1] = 15 & ~(W_KSIDE | W_QSIDE);
CASTLE_MASK[SQ_H1] = 15 & ~W_KSIDE;
CASTLE_MASK[SQ_A1] = 15 & ~W_QSIDE;
CASTLE_MASK[SQ_E8] = 15 & ~(B_KSIDE | B_QSIDE);
CASTLE_MASK[SQ_H8] = 15 & ~B_KSIDE;
CASTLE_MASK[SQ_A8] = 15 & ~B_QSIDE;

// Deterministic Zobrist keys (two 32-bit halves -> one safe integer key).
let seed = 0x9e3779b9;
const rnd = () => {
  seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5;
  return seed >>> 0;
};
const Z_PIECE_A = new Uint32Array(16 * 128).map(rnd), Z_PIECE_B = new Uint32Array(16 * 128).map(rnd);
const Z_CASTLE_A = new Uint32Array(16).map(rnd), Z_CASTLE_B = new Uint32Array(16).map(rnd);
const Z_EP_A = new Uint32Array(8).map(rnd), Z_EP_B = new Uint32Array(8).map(rnd);
const Z_SIDE_A = rnd(), Z_SIDE_B = rnd();

export const squareName = (sq: number) => 'abcdefgh'[sq & 7] + (8 - (sq >> 4));
export const moveUci = (m: number) =>
  squareName(moveFrom(m)) + squareName(moveTo(m)) + TYPE_CHAR[movePromo(m)];

export class FastBoard {
  board = new Int8Array(128);
  turn = WHITE;
  castling = 0;
  ep = -1;
  half = 0;
  kings = [-1, -1];
  private hA = 0;
  private hB = 0;
  private keys: number[] = [];
  private stack: number[] = [];

  static fromFen(fen: string): FastBoard {
    const b = new FastBoard();
    const [placement, turn, castling = '-', ep = '-', half = '0'] = fen.trim().split(/\s+/);
    let sq = 0;
    for (const c of placement) {
      if (c === '/') sq += 8;
      else if (c >= '1' && c <= '8') sq += Number(c);
      else {
        const type = TYPE_CHAR.indexOf(c.toLowerCase());
        const color = c === c.toLowerCase() ? BLACK : WHITE;
        b.board[sq] = type | color;
        if (type === KING) b.kings[color >> 3] = sq;
        sq++;
      }
    }
    b.turn = turn === 'b' ? BLACK : WHITE;
    if (castling.includes('K')) b.castling |= W_KSIDE;
    if (castling.includes('Q')) b.castling |= W_QSIDE;
    if (castling.includes('k')) b.castling |= B_KSIDE;
    if (castling.includes('q')) b.castling |= B_QSIDE;
    if (ep !== '-') b.ep = (8 - Number(ep[1])) * 16 + (ep.charCodeAt(0) - 97);
    b.half = Number(half) || 0;
    b.computeHash();
    b.keys.push(b.key());
    return b;
  }

  private computeHash() {
    let a = 0, c = 0;
    for (let sq = 0; sq < 128; sq++) {
      if (sq & 0x88) { sq += 7; continue; }
      const p = this.board[sq];
      if (p) { a ^= Z_PIECE_A[p * 128 + sq]; c ^= Z_PIECE_B[p * 128 + sq]; }
    }
    a ^= Z_CASTLE_A[this.castling]; c ^= Z_CASTLE_B[this.castling];
    if (this.ep >= 0) { a ^= Z_EP_A[this.ep & 7]; c ^= Z_EP_B[this.ep & 7]; }
    if (this.turn === BLACK) { a ^= Z_SIDE_A; c ^= Z_SIDE_B; }
    this.hA = a >>> 0; this.hB = c >>> 0;
  }

  private key() {
    return this.hA * 0x200000 + (this.hB & 0x1fffff);
  }

  /** Is `sq` attacked by side `by` (0 = white, 8 = black)? */
  attacked(sq: number, by: number): boolean {
    const b = this.board;
    if (by === WHITE) {
      if (!((sq + 15) & 0x88) && b[sq + 15] === PAWN) return true;
      if (!((sq + 17) & 0x88) && b[sq + 17] === PAWN) return true;
    } else {
      if (!((sq - 15) & 0x88) && b[sq - 15] === (PAWN | BLACK)) return true;
      if (!((sq - 17) & 0x88) && b[sq - 17] === (PAWN | BLACK)) return true;
    }
    const knight = KNIGHT | by, king = KING | by;
    for (let i = 0; i < 8; i++) {
      let t = sq + KNIGHT_OFFSETS[i];
      if (!(t & 0x88) && b[t] === knight) return true;
      t = sq + KING_OFFSETS[i];
      if (!(t & 0x88) && b[t] === king) return true;
    }
    const bishop = BISHOP | by, rook = ROOK | by, queen = QUEEN | by;
    for (let i = 0; i < 4; i++) {
      let o = BISHOP_OFFSETS[i], t = sq + o;
      while (!(t & 0x88)) {
        const p = b[t];
        if (p) { if (p === bishop || p === queen) return true; break; }
        t += o;
      }
      o = ROOK_OFFSETS[i]; t = sq + o;
      while (!(t & 0x88)) {
        const p = b[t];
        if (p) { if (p === rook || p === queen) return true; break; }
        t += o;
      }
    }
    return false;
  }

  inCheck(): boolean {
    return this.attacked(this.kings[this.turn >> 3], this.turn ^ BLACK);
  }

  /** Pseudo-legal moves in chess.js generation order. */
  pseudoMoves(out: number[]) {
    const b = this.board, us = this.turn, them = us ^ BLACK;
    const forward = us === WHITE ? -16 : 16;
    const startRow = us === WHITE ? 6 : 1, lastRow = us === WHITE ? 0 : 7;
    const caps = us === WHITE ? [-17, -15] : [17, 15];
    const addPawn = (from: number, to: number, flags: number) => {
      if (to >> 4 === lastRow) for (const pr of PROMOTIONS) out.push(encode(from, to, pr, flags));
      else out.push(encode(from, to, 0, flags));
    };
    for (let from = 0; from < 128; from++) {
      if (from & 0x88) { from += 7; continue; }
      const p = b[from];
      if (!p || (p & BLACK) !== us) continue;
      const type = p & 7;
      if (type === PAWN) {
        const one = from + forward;
        if (!(one & 0x88) && !b[one]) {
          addPawn(from, one, 0);
          const two = one + forward;
          if (from >> 4 === startRow && !b[two]) out.push(encode(from, two, 0, F_BIG_PAWN));
        }
        for (const c of caps) {
          const to = from + c;
          if (to & 0x88) continue;
          if (b[to] && (b[to] & BLACK) === them) addPawn(from, to, F_CAPTURE);
          else if (to === this.ep) out.push(encode(from, to, 0, F_EP));
        }
        continue;
      }
      const offsets = type === KNIGHT ? KNIGHT_OFFSETS : type === BISHOP ? BISHOP_OFFSETS
        : type === ROOK ? ROOK_OFFSETS : KING_OFFSETS;
      const slides = type === BISHOP || type === ROOK || type === QUEEN;
      for (const o of offsets) {
        let to = from + o;
        while (!(to & 0x88)) {
          const t = b[to];
          if (!t) out.push(encode(from, to, 0, 0));
          else {
            if ((t & BLACK) === them) out.push(encode(from, to, 0, F_CAPTURE));
            break;
          }
          if (!slides) break;
          to += o;
        }
      }
    }
    // Castling, generated after the board scan like chess.js.
    const k = this.kings[us >> 3];
    const homeKing = us === WHITE ? SQ_E1 : SQ_E8;
    const kside = us === WHITE ? W_KSIDE : B_KSIDE, qside = us === WHITE ? W_QSIDE : B_QSIDE;
    if (k === homeKing && this.castling & (kside | qside) && !this.attacked(k, them)) {
      if (this.castling & kside && !b[k + 1] && !b[k + 2] &&
          !this.attacked(k + 1, them) && !this.attacked(k + 2, them))
        out.push(encode(k, k + 2, 0, F_KSIDE));
      if (this.castling & qside && !b[k - 1] && !b[k - 2] && !b[k - 3] &&
          !this.attacked(k - 1, them) && !this.attacked(k - 2, them))
        out.push(encode(k, k - 2, 0, F_QSIDE));
    }
  }

  /** Legal moves in chess.js generation order. */
  legalMoves(): number[] {
    const pseudo: number[] = [];
    this.pseudoMoves(pseudo);
    const legal: number[] = [];
    for (const m of pseudo) if (this.isLegal(m)) legal.push(m);
    return legal;
  }

  /** Does pseudo-legal move `m` keep the mover's king safe? */
  isLegal(m: number): boolean {
    const us = this.turn;
    this.make(m);
    const ok = !this.attacked(this.kings[us >> 3], us ^ BLACK);
    this.unmake();
    return ok;
  }

  private xorPiece(p: number, sq: number) {
    this.hA ^= Z_PIECE_A[p * 128 + sq];
    this.hB ^= Z_PIECE_B[p * 128 + sq];
  }

  make(m: number) {
    const b = this.board, us = this.turn, them = us ^ BLACK;
    const from = moveFrom(m), to = moveTo(m), promo = movePromo(m), flags = moveFlags(m);
    const piece = b[from];
    const capSq = flags & F_EP ? to - (us === WHITE ? -16 : 16) : to;
    const captured = b[capSq];
    this.stack.push(m, captured, this.castling, this.ep, this.half, this.hA, this.hB);

    if (this.ep >= 0) { this.hA ^= Z_EP_A[this.ep & 7]; this.hB ^= Z_EP_B[this.ep & 7]; }
    this.hA ^= Z_CASTLE_A[this.castling]; this.hB ^= Z_CASTLE_B[this.castling];

    if (captured) { this.xorPiece(captured, capSq); b[capSq] = 0; }
    this.xorPiece(piece, from);
    b[from] = 0;
    const placed = promo ? promo | us : piece;
    b[to] = placed;
    this.xorPiece(placed, to);
    if ((piece & 7) === KING) {
      this.kings[us >> 3] = to;
      if (flags & (F_KSIDE | F_QSIDE)) {
        const rFrom = flags & F_KSIDE ? to + 1 : to - 2, rTo = flags & F_KSIDE ? to - 1 : to + 1;
        const rook = b[rFrom];
        this.xorPiece(rook, rFrom); b[rFrom] = 0;
        b[rTo] = rook; this.xorPiece(rook, rTo);
      }
    }
    this.castling &= CASTLE_MASK[from] & CASTLE_MASK[to];

    this.ep = -1;
    if (flags & F_BIG_PAWN) {
      const enemyPawn = PAWN | them;
      if ((!((to - 1) & 0x88) && b[to - 1] === enemyPawn) || (!((to + 1) & 0x88) && b[to + 1] === enemyPawn))
        this.ep = to - (us === WHITE ? -16 : 16);
    }
    this.half = (piece & 7) === PAWN || captured ? 0 : this.half + 1;
    this.turn = them;

    if (this.ep >= 0) { this.hA ^= Z_EP_A[this.ep & 7]; this.hB ^= Z_EP_B[this.ep & 7]; }
    this.hA ^= Z_CASTLE_A[this.castling]; this.hB ^= Z_CASTLE_B[this.castling];
    this.hA ^= Z_SIDE_A; this.hB ^= Z_SIDE_B;
    this.hA >>>= 0; this.hB >>>= 0;
    this.keys.push(this.key());
  }

  unmake() {
    this.keys.pop();
    const s = this.stack;
    const hB = s.pop()!, hA = s.pop()!, half = s.pop()!, ep = s.pop()!, castling = s.pop()!;
    const captured = s.pop()!, m = s.pop()!;
    const b = this.board, them = this.turn, us = them ^ BLACK;
    const from = moveFrom(m), to = moveTo(m), promo = movePromo(m), flags = moveFlags(m);
    const piece = promo ? PAWN | us : b[to];
    b[from] = piece;
    b[to] = 0;
    if ((piece & 7) === KING) {
      this.kings[us >> 3] = from;
      if (flags & (F_KSIDE | F_QSIDE)) {
        const rFrom = flags & F_KSIDE ? to + 1 : to - 2, rTo = flags & F_KSIDE ? to - 1 : to + 1;
        b[rFrom] = b[rTo]; b[rTo] = 0;
      }
    }
    if (captured) b[flags & F_EP ? to - (us === WHITE ? -16 : 16) : to] = captured;
    this.turn = us; this.castling = castling; this.ep = ep; this.half = half;
    this.hA = hA; this.hB = hB;
  }

  /** Fifty-move rule, insufficient material or threefold repetition (not stalemate). */
  isDrawExceptStalemate(): boolean {
    if (this.half >= 100) return true;
    if (this.repetitions() >= 3) return true;
    return this.insufficientMaterial();
  }

  /**
   * How many times the current position occurred on this line (root included).
   * Positions before the last capture or pawn move cannot repeat, so only the last
   * `half` plies are scanned.
   */
  private repetitions(): number {
    const keys = this.keys, last = keys.length - 1, key = keys[last];
    let count = 0;
    for (let i = last, stop = Math.max(0, last - this.half); i >= stop; i--) if (keys[i] === key) count++;
    return count;
  }

  private insufficientMaterial(): boolean {
    let pieces = 0, bishops = 0, knights = 0, light = 0;
    const b = this.board;
    for (let sq = 0; sq < 128; sq++) {
      if (sq & 0x88) { sq += 7; continue; }
      const p = b[sq] & 7;
      if (!p) continue;
      pieces++;
      if (p === BISHOP) { bishops++; if (((sq >> 4) + (sq & 7)) & 1) light++; }
      else if (p === KNIGHT) knights++;
      else if (p !== KING) return false;
    }
    if (pieces === 2) return true;
    if (pieces === 3 && (bishops === 1 || knights === 1)) return true;
    return pieces === bishops + 2 && (light === 0 || light === bishops);
  }

  /** Same formula as engine.ts evaluate(), from the side to move. */
  evaluate(): number {
    const b = this.board;
    let score = 0;
    for (let sq = 0; sq < 128; sq++) {
      if (sq & 0x88) { sq += 7; continue; }
      const p = b[sq];
      if (!p) continue;
      const type = p & 7, white = !(p & BLACK);
      const x = sq & 7, y = 7 - (sq >> 4);
      const center = 7 - Math.abs(3.5 - x) - Math.abs(3.5 - y);
      const positional = type === PAWN ? (white ? y : 7 - y) * 9
        : type === KNIGHT || type === BISHOP ? center * 9
        : type === KING ? -center * 3
        : center * 2;
      score += (white ? 1 : -1) * (PIECE_VALUE[type] + positional);
    }
    return this.turn === WHITE ? score : -score;
  }

  pieceAt(sq: number) { return this.board[sq] & 7; }
}
