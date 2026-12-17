// Batch 6 (en), #570 /daily-chess-puzzle-for-kids/ — appux ветка 130, 16.12. Chess.com facts: support.chess.com
// article 8708990 "How does the Daily Puzzle work?" (dated 1 Sep 2026, read 16 Dec 2026). Game facts: src/world/morning.ts.
// Positions checked with chess.js: scripts/batch6.test.mjs (npm test).
export const dailyBoards=[
 ['6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1','Ra8#','Puzzle 1. White to move: checkmate in one.','Answer: rook to a8. The black king is boxed in by its own pawns.'],
 ['7k/8/6K1/8/8/8/8/5Q2 w - - 0 1','Qf8#','Puzzle 2. White to move: checkmate in one.','Answer: queen to f8. The white king guards g7 and h7.'],
 ['4k3/8/8/3q4/8/8/8/3RK3 w - - 0 1','Rxd5','Puzzle 3. White to move: win a piece.','Answer: the rook takes the queen on d5. Nobody guards it.'],
];
const by='By the CHEZZIES team · Updated December 2026';
export const batch6En=[
 {slug:'daily-chess-puzzle-for-kids',title:'Chess.com Daily Puzzle Rules, and a Daily Chess Puzzle for Kids',h1:'Daily Chess Puzzle: How It Works',
 meta:by,metaDesc:'How the Chess.com daily puzzle works: hearts, hints, streaks, the calendar. Plus a free daily chess puzzle for kids from age 3 in Chezzies.',
 intro:'A daily chess puzzle: one new puzzle each day. Solve it, come back tomorrow.',puzzle:['checkmate',0],
 noFooter:true,
 sections:[
  ['How does the Chess.com daily puzzle work?','Everyone on Chess.com gets the same puzzle. It changes at midnight in your local time. You start with 5 hearts. A wrong move or a hint costs one heart. A full hint has two steps and costs two hearts. The puzzle still counts as solved with no hearts left.',{top:true,note:'Source: Chess.com Help, “How does the Daily Puzzle work?” (dated September 1, 2026). We checked it on December 16, 2026. Rules there can change. CHEZZIES is an independent game and is not affiliated with or endorsed by Chess.com. Chess.com is a trademark of its owner.'}],
  ['How does the daily puzzle streak work on Chess.com?','Solve each puzzle within 48 hours of its release to keep the streak. Every success adds a flame to the puzzle calendar. Missed a day? Open the calendar and play the puzzle you missed.'],
  ['Is there a daily chess puzzle for kids?','Yes. In Chezzies, a kid gets one new easy puzzle every day, the same all day. It opens by itself on the game map; the campfire on the map opens it too. Each solved puzzle gives a sticker and a star for the week. 3 stars in a week open the hero chest, 7 open the golden chest; the days don’t have to be in a row. Inside: points for your heroes and coins.',{table:['Daily puzzle: Chess.com and Chezzies (Chess.com facts from Chess.com Help, checked December 16, 2026)',['','Chess.com','Chezzies'],[
   ['Who it’s for','Chess.com members','kids from age 3, the youngest with an adult'],
   ['New puzzle','every day at midnight, your local time','every day, one for the whole day'],
   ['Mistakes','a wrong move or a hint costs a heart, and the puzzle still counts','try again, no hearts to lose'],
   ['Missed a day','a streak counts only if you solve within 48 hours; missed puzzles stay in the calendar','no streak to lose: “Welcome back!”, and every sticker is kept'],
   ['Reward','a flame on the calendar','a sticker, stars of the week, chests']]]}],
  ['What happens if my child misses a day?','Nothing bad. Chezzies says “Welcome back!” and keeps every sticker. Only the days of this week count toward the chests.'],
  ['How can a kid solve a chess puzzle?','Look for three things, in this order. 1) Moves that give check. 2) Captures of a piece nobody guards. 3) Threats: what can the other side do next? Say the move out loud before you play it.'],
  ['Where to practice','Press the Start adventure button, at the top of this page or just below: the game opens right in your browser, no download. You play against the computer. It’s free, with no ads, and no account is needed to play. An account is optional, to save progress. There is no chat with other players.'],
 ],
 boardsNote:'Three puzzles like the daily one. White plays from the bottom. Checkmate (#) means the king is attacked and cannot escape.',
 boards:dailyBoards.map(([fen,,q,a])=>[fen,q,a]),
 tryTitle:'Your turn: tap a piece on this board to find the checkmate',
 keep:'Next: free guides on this site',keepNote:'Free CHEZZIES pages with more puzzles:',links:['chess-puzzles-for-kids','fastest-checkmates-for-kids','chess-mini-games-for-beginners']},
 {slug:'chess-piece-moves-cheat-sheet',title:'What Direction Can Chess Pieces Move? Cheat Sheet for Kids',h1:'What Direction Can Chess Pieces Move?',
 meta:by,metaDesc:'What direction can chess pieces move? One table for kids: each piece, its direction, how many squares and how it captures. Six diagrams. Free to print.',
 intro:'Rooks go straight, bishops diagonally, queens both. Knights jump in an L. Pawns: forward.',puzzle:['checkmate',1],
 noFooter:true,
 heroExtra:'<button type="button" class="cta ws-print ws-print-outline">Print sheet</button>',
 sections:[
  ['What can chess pieces move? One table','Each piece has its own direction. This table shows all six on one page.',{top:true,table:['What direction each chess piece can move',['Piece','Direction','How many squares','How it captures'],[
   ['King','any direction: forward, back, sideways, diagonally','1','the same way it moves'],
   ['Queen','any straight line: forward, back, sideways, diagonally','any number','the same way it moves'],
   ['Rook','forward, back, left, right','any number','the same way it moves'],
   ['Bishop','diagonally, forward or back','any number','the same way it moves'],
   ['Knight','an L: two squares one way, then one to the side','always that L','lands on the piece; it jumps over others'],
   ['Pawn','forward only','1 (2 on its first move)','one square diagonally forward']]]}],
  ['What do chess pieces move like?','Each piece has its own path: straight lines, diagonals, an L, or one square. The table above shows all six.'],
  ['Which chess pieces can move backward?','All of them except the pawn. A pawn never moves back.'],
  ['Which piece can move in every direction?','The king and the queen. The king steps one square; the queen goes as far as the path is free.'],
  ['Can a chess piece jump over other pieces?','Only the knight. Every other piece stops when a piece is in its way.'],
  ['Is the sheet free to print?','Yes. It’s free, with no account and no download. Press “Print sheet.”'],
  ['Where to practice','Press Start adventure, at the top or just below. The game opens in your browser: free, no download, no ads. You play against the computer, with no chat with other players. No account needed to play; an account is optional, to save progress. Kids can start from age 3; the youngest play with an adult.',{note:'Learning one piece at a time? <a href="/how-do-chess-pieces-move/">How do chess pieces move</a> explains each piece step by step.'}],
 ],
 boardsNote:'Dots show where the piece can go from its square. Rings show where a pawn can capture.',sheetTitle:'What Direction Can Chess Pieces Move?',
 moves:[['k','e4','King','One square in any direction.'],['q','d4','Queen','Any number of squares in any straight line.'],['r','d4','Rook','Any number of squares, straight along a row or column.'],['b','d4','Bishop','Any number of squares, diagonally.'],['n','d4','Knight','An L: two squares one way, one to the side. Jumps over pieces.'],['p','e2','Pawn','Forward one square, two on its first move. Captures one square diagonally forward.']],
 keep:'Next: free guides on this site',keepNote:'Free CHEZZIES pages for kids:',links:['how-do-chess-pieces-move','chess-rules-cheat-sheet-for-kids','chess-mini-games-for-beginners']},
];
