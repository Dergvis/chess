// Batch 7 (en), appseo 17.12: #603 board direction, #605 backwards, #607 how many squares, #608 making a move, #609 why pieces look so.
// appux ветка 130, 17.12. Boards and square counts checked with chess.js: scripts/batch7.test.mjs (npm test).
// Game fact (#608): "Tap a piece, then tap the square to move it" — src (in-game hint).
const by='By the CHEZZIES team · Updated December 2026';
// #603: small picture of the right and the wrong way round (h1 light = right).
function orient(ok){const s=22;let r='';for(let y=0;y<8;y++)for(let x=0;x<8;x++){const rank=8-y,file=x;const light=ok?(file+rank)%2===0:(file+rank)%2===1;r+=`<rect x="${x*s}" y="${y*s}" width="${s}" height="${s}" fill="${light?'#f3dfb4':'#9a6b3f'}"/>`;}
 const mark=`<rect x="${7*s+1}" y="${7*s+1}" width="${s-2}" height="${s-2}" fill="none" stroke="${ok?'#1f9d55':'#d64545'}" stroke-width="3"/>`;
 return `<figure class="orient-pic" style="display:inline-block;margin:8px 12px 8px 0;text-align:center"><svg width="${8*s}" height="${8*s}" viewBox="0 0 ${8*s} ${8*s}" role="img" aria-label="${ok?'Right: the corner square on your right is light':'Wrong: the corner square on your right is dark'}">${r}${mark}</svg><figcaption><b>${ok?'✓ Right':'✗ Wrong'}</b><br>${ok?'light square bottom right':'dark square bottom right — turn the board'}</figcaption></figure>`;}
export const orientPics=orient(true)+orient(false);
export const batch7Boards={
 start:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
 afterE4:'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
 backwards:'4k3/8/8/3N4/8/3P4/8/4K3 w - - 0 1',
};
// [piece, square, label, rule, expected number of squares on an empty board] — checked in the test
export const reach=[
 ['q','d4','Queen in the middle: 27 squares','The most of any piece. Any straight line, any distance.',27],
 ['q','a1','Queen in a corner: 21 squares','Even from a corner, the queen reaches far.',21],
 ['r','d4','Rook: always 14 squares','From any square: 7 along the row, 7 along the column.',14],
 ['b','d4','Bishop in the middle: 13 squares','Diagonals are longest in the middle.',13],
 ['b','a1','Bishop in a corner: 7 squares','Only one diagonal from a corner.',7],
 ['n','d4','Knight in the middle: 8 squares','Eight L-shaped jumps.',8],
 ['n','a1','Knight in a corner: 2 squares','“A knight on the rim is dim.”',2],
 ['k','e4','King in the middle: 8 squares','One step in any direction. In a corner: only 3.',8],
];
export const batch7En=[
 {slug:'which-way-does-a-chess-board-go',title:'Which Way Does a Chess Board Go? Light Square on the Right',h1:'Which Way Does a Chess Board Go?',
 meta:by,metaDesc:'Which direction does a chess board go? Each player has a light square in the bottom-right corner. White at the bottom, letters a–h left to right.',
 intro:'Turn the board so each player has a light square in the bottom-right corner. “Light on the right.”',puzzle:['checkmate',7],
 noFooter:true,
 sections:[
  ['Which direction does a chess board go?','Each player has a light square in the corner on their right. Say it out loud: “light on the right.” If the corner on your right is dark, turn the board a quarter turn. A chess board has no top or bottom other than this rule.',{top:true,note:orientPics}],
  ['Which way round does the board go for White and Black?','White sits on one side, Black on the other. Both players see a light square in their right-hand corner. White’s pieces go on the two rows nearest White. Black’s go on the two rows nearest Black.'],
  ['Where do the letters and numbers go?','Every square has a name: a letter for its column and a number for its row, like e4. From White’s side, the letters a to h run from left to right. The numbers 1 to 8 run from White’s side to Black’s side. So White’s right-hand corner is h1, a light square.',{table:['Check your board in 10 seconds',['Check','Right'],[
   ['Corner on your right','light square (h1 for White, a8 for Black)'],
   ['White’s pieces','rows 1 and 2'],
   ['Letters, seen from White','a on the left, h on the right'],
   ['White queen','on d1, a light square (the black queen goes on d8, a dark one). Kids remember: “queen on her colour”'],
   ['Kings','face each other in the same column (e1 and e8)']]]}],
  ['What if the board was set up the wrong way?','Before the first move, just turn the board and set the pieces again. In a game with an adult, it’s fine to stop and fix it. In Chezzies, the board on screen is always the right way round.'],
  ['Where to practice','Press Start adventure, at the top or just below. The game opens in your browser: free, no download, no ads. You play against the computer, with no chat with other players. No account needed to play; an account is optional, to save progress. Kids can start from age 3; the youngest play with an adult.',{note:'Next step: <a href="/how-to-set-up-a-chessboard/">how to set up a chessboard</a> piece by piece.'}],
 ],
 boardsNote:'The board the right way round. White’s pieces are at the bottom of the picture; the square in the bottom-right corner (h1) is light.',
 boards:[[ 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1','The right way: light square on the right','Letters a–h from left to right, White on rows 1 and 2.']],
 keep:'Next: free guides on this site',keepNote:'Free CHEZZIES pages for kids:',links:['how-to-set-up-a-chessboard','how-do-chess-pieces-move','how-to-play-chess-for-kids']},

 {slug:'can-chess-pieces-move-backwards',title:'Can Chess Pieces Move Backwards? All Except the Pawn',h1:'Can Chess Pieces Move Backwards?',
 meta:by,metaDesc:'Can all chess pieces move forward and backwards? Yes, all except the pawn. A simple table for kids: forward, backward and sideways for each piece.',
 intro:'Yes: the king, queen, rook, bishop and knight can all move backwards. Only the pawn can’t.',puzzle:['checkmate',5],
 noFooter:true,
 sections:[
  ['Can all chess pieces move forward and backwards?','All pieces except the pawn can move both forward and backwards. The pawn only moves forward, one square at a time (two on its first move).',{top:true,table:['Forward, backward and sideways',['Piece','Forward','Backward','Sideways'],[
   ['King','yes, 1 square','yes, 1 square','yes, 1 square'],
   ['Queen','yes','yes','yes'],
   ['Rook','yes','yes','yes'],
   ['Bishop','yes, diagonally','yes, diagonally','no'],
   ['Knight','yes, in an L','yes, in an L','only as part of the L'],
   ['Pawn','yes','never','no (it captures diagonally forward)']]]}],
  ['Why can’t a pawn move backwards?','That is simply the rule: a pawn marches ahead and never retreats. So think before you push a pawn: you can’t take that move back.'],
  ['What happens when a pawn reaches the last row?','It turns into a queen, rook, bishop or knight (most players choose a queen). From then on it moves like that piece, so it can go backwards too.'],
  ['Can a bishop or a knight move back?','Yes. A bishop goes back along a diagonal. A knight jumps back in an L, and it can jump over pieces.'],
  ['Where to practice','Press Start adventure, at the top or just below. The game opens in your browser: free, no download, no ads. You play against the computer, with no chat with other players. No account needed to play; an account is optional, to save progress. Kids can start from age 3; the youngest play with an adult.',{note:'All directions on one page: <a href="/chess-piece-moves-cheat-sheet/">chess piece moves cheat sheet</a>. One piece at a time: <a href="/how-do-chess-pieces-move/">how do chess pieces move</a>.'}],
 ],
 boardsNote:'White plays from the bottom.',
 boards:[[ '4k3/8/8/3N4/8/3P4/8/4K3 w - - 0 1','Who can go back here?','The knight on d5 can jump back to c3, e3, b4 or f4. The king can step back too. The pawn on d3 can only go forward to d4.']],
 keep:'Next: free guides on this site',keepNote:'Free CHEZZIES pages for kids:',links:['chess-piece-moves-cheat-sheet','how-do-chess-pieces-move','chess-rules-for-kids']},

 {slug:'how-many-squares-can-chess-pieces-move',title:'How Many Squares Can Each Chess Piece Move? Table for Kids',h1:'How Many Squares Can Each Chess Piece Move?',
 meta:by,metaDesc:'How many squares can a chess piece move? King 1, pawn 1–2, rook, bishop, queen up to 7. Most squares reachable: queen 27, rook 14, knight 8.',
 intro:'In one move: king 1 square, pawn 1 (or 2 on its first move), rook, bishop and queen up to 7, knight one L-jump.',puzzle:['checkmate',6],
 noFooter:true,
 heroExtra:'<button type="button" class="cta ws-print ws-print-outline">Print sheet</button>',
 sections:[
  ['How many spaces can a chess piece move in one turn?','This is how far a piece can go in a single move, on a free path.',{top:true,table:['How far each piece can move in one turn',['Piece','How far in one move'],[
   ['King','1 square'],
   ['Pawn','1 square forward; 2 on its first move'],
   ['Knight','always the same L: 2 squares one way, 1 to the side'],
   ['Rook','1 to 7 squares, straight'],
   ['Bishop','1 to 7 squares, diagonally'],
   ['Queen','1 to 7 squares, straight or diagonally']]]}],
  ['How many squares can each piece reach?','A different number: how many squares a piece can choose from, counting all its directions. Example: a rook goes at most 7 squares in one move, but it has 7 squares along its row plus 7 along its column, so 14 to choose from. On an empty board, the middle gives more choices than a corner.',{table:['Squares a piece can reach on an empty board',['Piece','Fewest (corner)','Most (middle)'],[
   ['Queen','21','27'],['Rook','14','14 (always)'],['Bishop','7','13'],['Knight','2','8'],['King','3','8'],['Pawn','1–2 squares ahead; captures diagonally forward','1–2 squares ahead; captures diagonally forward']]]}],
  ['Why do pieces like the middle?','More squares to reach means more ways to attack and defend. That is why kids learn “knights in the middle, not on the edge.”'],
  ['Where to practice','Press Start adventure, at the top or just below. The game opens in your browser: free, no download, no ads. You play against the computer, with no chat with other players. No account needed to play; an account is optional, to save progress. Kids can start from age 3; the youngest play with an adult.',{note:'Which way each piece goes: <a href="/chess-piece-moves-cheat-sheet/">chess piece moves cheat sheet</a>.'}],
 ],
 boardsNote:'Dots show every square the piece can reach from its square on an empty board. Count them!',sheetTitle:'How Many Squares Can Each Piece Reach?',noTopNote:true,
 moves:reach.map(([c,sq,l,t])=>[c,sq,l,t]),
 keep:'Next: free guides on this site',keepNote:'Free CHEZZIES pages for kids:',links:['chess-piece-moves-cheat-sheet','how-do-chess-pieces-move','chess-mini-games-for-beginners']},

 {slug:'how-to-make-a-move-in-chess',title:'How to Move Pieces on a Chess Board: First Move, Step by Step',h1:'How to Make a Move in Chess',
 meta:by,metaDesc:'How to move pieces on a chess board, step by step: White goes first, one move per turn, how to capture, touch-move.',
 intro:'White moves first. Then you take turns: one piece, one move each time.',puzzle:['checkmate',4],
 noFooter:true,
 sections:[
  ['How do you move pieces on a chess board, step by step?','Every square has a name: a letter for its column and a number for its row, so e2 is column e, row 2. 1) White makes the first move. 2) Pick one of your pieces. 3) Put it on a square it is allowed to reach. 4) Let go: your turn is over. 5) Now the other player moves. You can’t skip a turn and you can’t move twice.',{top:true}],
  ['How do you capture a piece?','Move your piece onto the square of the other player’s piece. Take their piece off the board, and leave yours on that square. You can never capture your own pieces.'],
  ['What is “touch-move”?','A club and tournament rule: if you touch one of your pieces, you must move it. At home with young kids, many families skip this rule.'],
  ['Which moves are not allowed?','A move that leaves your own king in check. A move through other pieces (only the knight jumps). A pawn moving backwards.'],
  ['How do you move pieces in an online game?','In Chezzies: tap a piece, then tap the square where it should go. The game only accepts moves that follow the rules.'],
  ['Where to practice','Press Start adventure, at the top or just below. The game opens in your browser: free, no download, no ads. You play against the computer, with no chat with other players. No account needed to play; an account is optional, to save progress. Kids can start from age 3; the youngest play with an adult.',{note:'How each piece moves: <a href="/how-do-chess-pieces-move/">how do chess pieces move</a>. All the rules: <a href="/how-to-play-chess-for-kids/">how to play chess for kids</a>.'}],
 ],
 boardsNote:'A first move, from the start of the game. White’s pieces are at the bottom of the picture.',
 boards:[[ 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1','Before: White to move','A popular first move: the pawn in front of the king goes two squares forward, from square e2 to square e4.'],
  [ 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1','After the first move: Black’s turn','The pawn now stands on e4. Chess players write this move as “1. e4”. White’s turn is over; Black moves next.']],
 keep:'Next: free guides on this site',keepNote:'Free CHEZZIES pages for kids:',links:['how-do-chess-pieces-move','how-to-play-chess-for-kids','how-to-set-up-a-chessboard']},

 {slug:'why-do-chess-pieces-look-like-that',title:'Why Do Chess Pieces Look the Way They Do? A Short Story for Kids',h1:'Why Do Chess Pieces Look the Way They Do?',
 meta:by,metaDesc:'Why do chess pieces look the way they do? Most sets today use the Staunton design from 1849: shapes that are easy to tell apart. Plus where the rook, bishop and queen come from.',
 intro:'Most chess sets today use one design from 1849, the Staunton set, made so every piece is easy to tell apart.',puzzle:['checkmate',3],
 noFooter:true,
 sections:[
  ['Why do chess pieces look the way they do?','In the 1800s, chess sets looked different from town to town, and players mixed up pieces. In 1849 a London design, sold with the backing of the chess player Howard Staunton and named after him, gave each piece a simple shape you can recognise at a glance. Clubs and tournaments took it up, and it is still the usual set today.',{top:true}],
  ['What does each piece look like, and why?','Each shape hints at its name.',{table:['The shapes of the Staunton pieces',['Piece','Looks like','Hint'],[
   ['King','tall, with a cross on top','the tallest piece'],
   ['Queen','tall, with a crown','second tallest'],
   ['Rook','a castle tower','many kids call it a castle'],
   ['Bishop','a pointed hat with a cut','a bishop’s hat'],
   ['Knight','a horse’s head','the only piece shaped like an animal'],
   ['Pawn','a small round head','the smallest piece']]]}],
  ['Were chess pieces always like this?','No. Chess grew from an older game played in India about 1,500 years ago and later in Persia. There, the bishop was an elephant and the rook was a chariot. In Spanish the bishop is still called “alfil,” from an Arabic word for elephant. The queen was once a king’s adviser and a weak piece; in Europe in the late 1400s it became the queen and the strongest piece.',{note:'Historians still discuss many details of early chess. We keep to the widely agreed facts.'}],
  ['Do the shapes change how pieces move?','No. The shape only helps you see which piece is which; the rules are the same with any set. In Chezzies, the pieces are heroes with faces, and each one moves by the usual rules.'],
  ['Where to practice','Press Start adventure, at the top or just below. The game opens in your browser: free, no download, no ads. You play against the computer, with no chat with other players. No account needed to play; an account is optional, to save progress. Kids can start from age 3; the youngest play with an adult.',{note:'Learn the names of the pieces: <a href="/how-do-chess-pieces-move/">how do chess pieces move</a>.'}],
 ],
 keep:'Next: free guides on this site',keepNote:'Free CHEZZIES pages for kids:',links:['how-do-chess-pieces-move','how-to-set-up-a-chessboard','chess-rules-for-kids']},
];
