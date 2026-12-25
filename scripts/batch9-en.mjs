// Batch 9 (en), appseo 24.12: #734 2-move checkmate (Fool's Mate). appux ветка 130, 24.12.
// Boards checked with chess.js: scripts/batch9.test.mjs (npm test).
import {batch8Boards} from './batch8-en.mjs';
const by='By the CHEZZIES team · Updated December 2026';
const practice='Press Keep playing, just below. The game opens in your browser: free, no download, no ads. You play against the computer, with no chat with other players. No account needed; an account only saves progress. For kids from 3, with an adult at first.';
export const batch9Boards={
 foolBefore:'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2',
 foolMate:'rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3',
 whiteMate3:'rnbqkbnr/ppppp2p/5p2/6pQ/3PP3/8/PPP2PPP/RNB1KBNR b KQkq - 1 3',
};
const scholarTry={title:'Try it',fen:batch8Boards.scholar,solution:'h5f7',task:'White to move. This is Scholar’s Mate. Find checkmate in one move.',hint:'Look at f7. Only the black king protects it.',answer:'Queen takes on f7: checkmate. The bishop on c4 protects the queen, so the king can’t take her.'};
export const batch9En=[
 {slug:'2-move-checkmate-fools-mate',title:'2-Move Checkmate in Chess: Fool’s Mate Explained for Kids',h1:'The 2-Move Checkmate (Fool’s Mate)',
 meta:by,metaDesc:'Yes, you can checkmate in 2 moves: Fool’s Mate, 1.f3 e5 2.g4 Qh4#. How it works, why only Black can do it, how to avoid it, and the 3-move idea.',
 intro:'Yes, you can checkmate in 2 moves: Fool’s Mate, 1.f3 e5 2.g4 Qh4#. It needs two very bad White moves.',puzzle:['checkmate',2],
 noFooter:true,
 sections:[
  ['What is the 2-move checkmate called?','It is called Fool’s Mate. It is the fastest checkmate in chess: Black wins on Black’s second move. It only happens when White moves the f-pawn and the g-pawn and opens a diagonal to the white king.',{top:true}],
  ['How do you checkmate in 2 moves? Fool’s Mate step by step','Four moves in total, two for each side. Look at the boards below: the first shows the position before the last move, the second shows checkmate.',{ol:[
   '<b>1. f3</b> — White moves the f-pawn one square. This opens the diagonal to the king.',
   '<b>1… e5</b> — Black moves the e-pawn two squares. Now the black queen can come out.',
   '<b>2. g4</b> — White moves the g-pawn two squares. The diagonal from h4 to e1 is now open.',
   '<b>2… Qh4#</b> — # means checkmate. The black queen goes to h4: check. The king can’t move. Nothing can block. Nothing can capture the queen.']}],
  ['Can White checkmate in 2 moves?','No. White needs 3 moves at the very least. And only if Black plays very badly: 1.e4 g5 2.d4 f6 3.Qh5#. On move 2, only Black can give checkmate. That needs the two bad White moves of Fool’s Mate.'],
  ['How do you checkmate in 2 moves as Black?','Wait for White to move the f-pawn and the g-pawn. Then the queen goes to h4 with checkmate. Against a player who knows the opening basics, this will almost never happen. So don’t count on it.'],
  ['How do you avoid Fool’s Mate?','Don’t move the f-pawn and the g-pawn at the start. Begin with a centre pawn (e4 or d4), then bring out the knights and bishops. Before every move, ask: is my king still safe?'],
  ['Is Scholar’s Mate a 3-move checkmate? No, it is 4 moves','The famous quick checkmate for White is Scholar’s Mate: 1.e4 e5 2.Bc4 Nc6 3.Qh5 Nf6 4.Qxf7#. To be honest, it is 4 White moves, not 3. The queen and the bishop both attack f7. Only the black king protects that square. Try the last move on the board.',{try:scholarTry}],
  ['Is a 2-move checkmate possible in a real game?','Yes, but it is rare. It happens to beginners who move pawns near their king. Once a child knows Fool’s Mate, it is much easier to avoid.'],
  ['Where to practice',practice],
 ],
 boards:[[batch9Boards.foolBefore,'Fool’s Mate: before the last move','White has played f3 and g4. Black to move: the queen goes to h4.'],
  [batch9Boards.foolMate,'Fool’s Mate: checkmate','The queen on h4 checks the king on e1. The king has no free square, and no white piece can block on g3 or f2, or capture the queen.'],
  [batch9Boards.whiteMate3,'White’s fastest checkmate: 3 moves','After 1.e4 g5 2.d4 f6 the queen goes to h5: checkmate. It works only after two very bad Black moves.']],
 links:['fastest-checkmates-for-kids','checkmate-in-one-puzzles','chess-rules-for-kids']},
];
