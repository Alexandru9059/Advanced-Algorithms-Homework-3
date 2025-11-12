# Report

## Code Fixes

### Errors found in heuristic_agent.js:
- **[evaluateBoard](./heuristic_agent.js#L2)**: 
  - **[Lines 12-13](./heuristic_agent.js#L12-L13)**: The order of loops is incorrect. Switch x with y in the for loops to compute correctly the values of column_height and aggregate_height.
  - **[Line 14](./heuristic_agent.js#L14)**: Need to check if board[x][y] is also null or undefined, as board can take any type of these values.

- **[getPossibleMoves](./heuristic_agent.js#L75)**: 
  - **[Line 81](./heuristic_agent.js#L81)**: Due to the way shapes are stored in a binary value, the coordinate x does not represent the true column from where the tetris piece starts. Thus, the x coordinate range must be extended from -3 to nx.
  - **[Lines 82-84](./heuristic_agent.js#L82-L84)**: If the return of getDropPosition is -1 => the value cannot be placed anywhere on that column.
  - **[Line 91](./heuristic_agent.js#L91)**: In Javascript, attributing a piece to another value creates a shallow copy, not a deep one. Thus, each time piece is modified, all the other pieces in the moves list also change. To fix, we must make sure that piece is a deep copy in the moves list.

- **[getDropPosition](./heuristic_agent.js#L115)**: 
  - **[Line 116-117](./heuristic_agent.js#L116-L117)**: Check if the piece can even be placed on the first row.

---

### Statistics after code fixes:

With the current bug corrections, the heuristic gives the following results:

`Final stats: score = 13880; rows cleared = 108`
`Final stats: score = 10970; rows cleared = 83`
`Final stats: score = 16980; rows cleared = 132`
`Final stats: score = 16990; rows cleared = 132`
`Final stats: score = 2350; rows cleared = 16`
`Final stats: score = 12060; rows cleared = 92`
`Final stats: score = 21470; rows cleared = 167`
`Final stats: score = 21480; rows cleared = 167`
`Final stats: score = 5880; rows cleared = 44`
`Final stats: score = 5600; rows cleared = 42`

#### Mean Values:
    Score = 12766; Rows Cleared = 98.3

---

## Turned Weight & Beam Search

### Turned Weights

Since the total score is based on the power function 2 to the power of complete Lines, let's change the evaluate board of the completeLines variable to this value.
After also modifying a bit the other coeficients, let's benchmark this heuristic:

`Final stats: score = 15790; rows cleared = 104`
`Final stats: score = 15670; rows cleared = 111`
`Final stats: score = 9360; rows cleared = 68`
`Final stats: score = 14320; rows cleared = 96`
`Final stats: score = 50060; rows cleared = 340`
`Final stats: score = 34980; rows cleared = 242`
`Final stats: score = 4200; rows cleared = 28`
`Final stats: score = 7510; rows cleared = 51`
`Final stats: score = 21170; rows cleared = 147`
`Final stats: score = 6770; rows cleared = 48`

#### Mean Values:
    Score = 17983; Rows Cleared = 123.5

---

### New Feature

Due to the fact that the purpose of the game is to prevent reaching the top, let's add the value maxHeightColumn as a variable in the evaluateBoard function. Moreover, to make sure the columns are as close as possible in terms of height values, let's add the difference maxHeightColumn - minHeightColumn.
Statistics after this new feature:

`Final stats: score = 17570; rows cleared = 132`
`Final stats: score = 36150; rows cleared = 279`
`Final stats: score = 38560; rows cleared = 299`
`Final stats: score = 27900; rows cleared = 213`
`Final stats: score = 52580; rows cleared = 412`
`Final stats: score = 27040; rows cleared = 211`
`Final stats: score = 11830; rows cleared = 86`
`Final stats: score = 7650; rows cleared = 55`
`Final stats: score = 22940; rows cleared = 170`
`Final stats: score = 15830; rows cleared = 122`

#### Mean Values:
    Score = 25805; Rows Cleared = 197.9

---

### Beam Search:

By the nature of this game, Beam Search is the best for this task. For each possible position of the current piece, Beam Search then checks all possible moves for the next one and maintains the bestscore for the second piece as the score for the position of the initial piece. It then compares these scores and finds the best move.
Beam Search Agent on this task has the following results:

`Final stats: score = 761190; rows cleared = 5953`

Due to how long the run takes, I was only able to do one run.