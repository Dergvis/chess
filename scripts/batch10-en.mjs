// Batch 10 (en), appseo 25.12: #745 chess for beginners online. appux ветка 130, 25.12.
// Boards checked with chess.js (start position + mate-in-one).
const by='By the CHEZZIES team';
const practice='Press Play free, just below. The game opens in your browser: free, no download, no ads. You play against the computer, starting with easy opponents, with no chat with other players. No account needed; an account only saves progress. For kids from 3, with an adult at first.';
export const batch10Boards={
 start:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
 backRank:'6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1',
};
const backRankTry={title:'Try it',fen:batch10Boards.backRank,solution:'a1a8',task:'White to move. Find checkmate in one move.',hint:'The black king is stuck behind its own pawns. Look at the top row, where the black king stands.',answer:'Rook to a8: checkmate. The pawns block the king, and the rook covers the whole row.'};
export const batch10En=[
 {slug:'chess-for-beginners-online',title:'Learn Chess Online Free for Beginners: Start in 5 Steps',h1:'Learn to Play Chess Online for Beginners',
 meta:by,metaDesc:'Learn to play chess online for free as a beginner: what to learn first, in what order, and where to practice in your browser with no download and no ads.',
 intro:'Learn chess online for free, no download. Learn the moves, then checkmate.',puzzle:['checkmate',1],keep:'Play free',
 noFooter:true,
 sections:[
  ['Can a beginner learn chess online for free?','Yes. You need a board on the screen, the rules, and an opponent who waits for you. On CHEZZIES the opponent is the computer, so you can take your time, make mistakes and try again.'],
  ['What should a beginner learn first?','Learn in this order. Do not move on until the step feels easy.',{ol:[
   '<b>The board.</b> 64 squares. Place it with a light square in the bottom-right corner.',
   '<b>How each piece moves.</b> One piece at a time: rook, bishop, queen, king, knight, pawn.',
   '<b>Captures.</b> You take a piece by moving onto its square. Pawns take diagonally.',
   '<b>Check and checkmate.</b> Check: the king is attacked, and you must move it, block, or capture the attacker. Checkmate: check with no way out. It wins the game.',
   '<b>A full game.</b> Play short games against the computer and look for pieces it leaves unprotected.']}],
  ['How long does it take to learn chess?','Most beginners learn the moves in a few short sessions. Playing well takes much longer, and that is fine. Ten to fifteen minutes a day is a good start, for kids and for adults.'],
  ['What is the easiest checkmate to learn first?','The back-rank checkmate. The king hides behind its own pawns, and a rook or queen gives check on the last row. Try it on the board.',{try:backRankTry}],
  ['Can I play with a friend online here?','No. On CHEZZIES you play against the computer. There is no chat with other players. To play with a friend, sit at one real board together.'],
  ['Where to practice',practice],
 ],
 boards:[[batch10Boards.start,'The starting position','White always moves first. The queen stands on her own color: the white queen on a light square.']],
 links:['how-to-learn-chess-step-by-step','learn-chess-for-kids','how-to-play-chess-for-kids']},
];
