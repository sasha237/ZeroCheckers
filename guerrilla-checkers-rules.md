# Guerrilla Checkers — Restored Rules

*A two-player asymmetric abstract game reconstructed from the files in this folder.*

Guerrilla Checkers pits two opponents playing by different rules: the **State** moves and jumps like a checkers player, while the **Guerrilla** (also called the **Insurgent**) places stationary pieces on intersections, recalling Go.

> **Restoration note:** The handout and webpage establish the core game but omit some details. Recommendations needed for consistent tabletop play are marked **[Table ruling]**; they should not be mistaken for verbatim source text.

## 1. Players and equipment

- **Players:** Two players or teams—one State and one Guerrilla.
- **Board:** One standard 8 × 8 checkerboard.
- **State:** Six pieces, all placed on the board during setup. State pieces occupy **squares**.
- **Guerrilla:** Sixty-six pieces, initially held off the board in a supply. Guerrilla pieces occupy **intersections where square corners meet**, not squares.

Use visually distinct pieces for the two sides. The board must allow both players to see and reach its intersections; a Go-style grid drawn over or beside the checkerboard can help.

## 2. Setup

Place the six State pieces in the following central formation. In this diagram, `S` is a State piece and `·` is an empty square. Files `a`–`h` run left to right and ranks `1`–`8` top to bottom, matching the supplied opening screenshot.

```text
    a   b   c   d   e   f   g   h
1   ·   ·   ·   ·   ·   ·   ·   ·
2   ·   ·   ·   ·   ·   ·   ·   ·
3   ·   ·   ·   ·   S   ·   ·   ·
4   ·   ·   ·   S   ·   S   ·   ·
5   ·   ·   S   ·   S   ·   ·   ·
6   ·   ·   ·   S   ·   ·   ·   ·
7   ·   ·   ·   ·   ·   ·   ·   ·
8   ·   ·   ·   ·   ·   ·   ·   ·
```

The Guerrilla begins with all 66 pieces off the board. The Guerrilla takes the first turn.

## 3. Turn sequence

Players alternate complete turns:

1. Guerrilla turn.
2. State turn.
3. Repeat until a winning condition is met.

Resolve captures immediately whenever they occur. The game can therefore end in the middle of a turn.

## 4. Guerrilla turn

On each turn, the Guerrilla must:

1. Take **two pieces** from its supply.
2. Place them, one at a time, on **two different empty intersections**.
3. Resolve any State captures caused by each placement before making the next placement.

Additional rules:

- Guerrilla pieces never move after being placed.
- More than one Guerrilla piece may not occupy the same intersection.
- Guerrilla pieces do not move, jump, or directly remove other Guerrilla pieces. Despite the Go analogy, no other Go capture or territory rules are used.
- Captured Guerrilla pieces remain out of the game; they do **not** return to the supply. **[Table ruling: this preserves the stated limit of 66 placements over 33 turns.]**

### Capturing a State piece

A State piece is captured and removed from the board when Guerrilla pieces occupy **all four corners of its square**.

- The fourth and final corner may be occupied on the Guerrilla's current placement; the State piece is removed immediately.
- If one placement completes the surround of more than one State piece, remove all such pieces. **[Table ruling: this is the natural consequence of immediate capture resolution.]**
- If the captured piece was the last State piece, the Guerrilla wins immediately.

**Board edges and corners [Table ruling]:** Treat the board as having a 9 × 9 lattice of intersections, including its outside boundary. Every square has four corners, so edge and corner State pieces also require four surrounding Guerrilla pieces. Edges are dangerous because State pieces have fewer diagonal escape routes, not because fewer surrounding pieces are required.

## 5. State turn

The State moves exactly **one** of its pieces. It may make either a noncapturing move or begin a capture.

### Noncapturing move

Move one State piece to an **empty diagonally adjacent square**. A State piece cannot move orthogonally or enter an occupied square.

**[Table ruling:]** A State piece may move diagonally in any of the four directions. The sources say “diagonally, like in Checkers” but provide no forward-only, promotion, or king rules.

### Capturing a Guerrilla piece

To capture, move one State piece diagonally from its current square to an **empty diagonally adjacent square**, jumping over a Guerrilla piece on the intersection shared by those two squares. Remove the jumped Guerrilla piece from the board.

Because State pieces occupy squares and Guerrilla pieces occupy intersections, each diagonal State move crosses exactly one intersection. Thus:

- If the crossed intersection is empty, the move is a noncapturing move.
- If it contains a Guerrilla piece and the destination square is empty, the move captures that Guerrilla piece.
- A State piece may not jump another State piece, and an occupied destination blocks the move.

### Continuing a capture

Once a State piece captures, that **same piece must continue capturing** until no further capture is available to it.

- After each jump, check the moving piece's new position.
- If it has another legal capture, it must make one; the player may choose which capture if several are available.
- The piece may change direction during the sequence.
- Remove each captured Guerrilla piece as it is jumped.
- The turn ends only when that piece has no legal capture remaining.

**[Table ruling:]** Choosing to begin a capture is optional if a legal noncapturing move is available; only continuation is compulsory. This follows the source's precise statement that “once the state player starts capturing pieces, it must continue,” rather than importing Checkers' usual forced-opening-capture rule.

## 6. Winning and game length

### Guerrilla victory

The Guerrilla wins immediately by capturing **all six State pieces**.

### State victory

The State wins if either condition is met:

1. It captures **all Guerrilla pieces on the board**. **[Table ruling: “on the board” clarifies the source's wording and makes an early clear-board victory meaningful even if unplaced Guerrilla pieces remain.]**
2. At least **one State piece remains** after the Guerrilla has placed all 66 pieces.

The Guerrilla places two pieces per turn, so the supply lasts **33 Guerrilla turns**. On the 33rd Guerrilla turn, resolve the second placement and any resulting captures. If any State piece survives, the State wins immediately; the State does not receive another turn. If no State piece survives, the Guerrilla wins.

## 7. Compact turn reference

**Guerrilla**

- Place exactly two supplied pieces on separate empty intersections.
- Resolve surrounds after each placement.
- Win immediately if no State pieces remain.

**State**

- Move one piece to an empty diagonal square.
- If the crossed intersection holds a Guerrilla piece, that move is a capture; remove it.
- After capturing, continue jumping with the same piece until it has no further capture.
- Win by clearing the board of Guerrilla pieces or by surviving the Guerrilla's 33rd turn.

## 8. Unspecified situations

The supplied materials do not define every possible stalemate or illegal-position question. Before facilitated or competitive play, agree that:

- A player may not place or move a piece onto an occupied location.
- A State player with no legal move **passes** rather than losing automatically. **[Table ruling: no stalemate rule is supplied; passing avoids inventing an additional victory condition.]**
- A capture already in progress must be completed before checking the State's clear-board victory. The State wins as soon as its final jump removes the last Guerrilla piece on the board.

## 9. Strategy and learning points

These are play guidance, not additional rules:

- **State:** Avoid excessive clustering and be cautious near the outside edges. Mobile State pieces can capture chains of Guerrillas, but can also be isolated and surrounded.
- **Guerrilla:** Numerical superiority does not equal individual strength. Use placement to restrict movement, isolate State pieces, and complete surrounds while protecting against diagonal jumps.
- **Both sides:** Success depends on understanding that the opponent is playing a different game, with different movement, power, and tactical priorities.

## 10. Facilitated play

The supplied facilitator worksheet does not add game mechanics. For each of up to two games, it provides space to record:

- State team name, opening strategy, winning/losing conditions, team leader, and notes.
- Insurgent team name, opening strategy, winning/losing conditions, and notes.

For a short debrief, ask each side to explain its opening plan, how its understanding of the opponent changed, which captures or escapes were decisive, and what it would do differently in a rematch.

## Source basis

- `Guerrilla Checkers Handout.pdf` — primary rules text, objectives, supply limit, and strategic themes.
- `guerrilla-checkers.html` — duplicate core rules plus the emphasis on asymmetry of information, movement, and power.
- `GC image terroristf89c.png` — opening State formation and the distinction between State squares and Guerrilla intersections.
- `Guerrilla-Checkers-website228e.jpg` — corroborating views of both digital player boards.
- `ECCO Facilitator Worksheets.pdf` — facilitated-play record fields; no additional rules.
