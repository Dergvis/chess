// Batch 5 (en), #201 /chess-mini-games-for-beginners/ and #232 /chess-rules-cheat-sheet-for-kids/ — appux 3841, appcopy 3883, appseo 3884 ПОДТВЕРЖДАЮ (seo: wording applied).
// Positions checked with chess.js: scripts/batch5-en.test.mjs (npm test).
export const miniGames=[
 ['Pawn Game','4k3/pppppppp/8/8/8/8/PPPPPPPP/4K3 w - - 0 1','Only pawns move. The first pawn to reach the far edge wins.','How pawns move and capture.','Kings stay on the board but sit out. Only pawns play.'],
 ['Capture the Piece','4k3/8/8/n7/8/8/8/R3K3 w - - 0 1','Take the piece that nobody guards.','Look before you capture: is the piece protected?','White to move. Which piece can the rook take safely?'],
 ['Rook Mate','7k/8/6K1/8/8/8/8/R7 w - - 0 1','Use your king and rook to trap the lone king on the edge.','Checkmate with a rook, and why the king helps.','White to move. Rook to a8 is checkmate.'],
 ['Mini-Board 5×5','8/8/8/rnbqk3/ppppp3/8/PPPPP3/RNBQK3 w - - 0 1','Play normal chess on a small corner of the board.','Pieces meet fast, so kids see captures and threats sooner.','Play on the a1–e5 corner. Ignore the rest of the board.'],
 ['Knight Race','4k3/8/8/8/8/8/8/1N2K3 w - - 0 1','Pick a target square. Reach it in fewer knight moves than your partner.','The knight’s L-shaped move.','White knight on b1. Pick a square and count the moves.'],
 ['Rook vs Pawns','4k3/1ppp4/8/8/8/8/8/R3K3 w - - 0 1','Capture all the pawns before one reaches the end of the board.','How far a rook reaches, and counting moves ahead.','White rook on a1 against three black pawns.'],
 ['Queen Corner','7k/8/5K2/8/8/8/8/3Q4 w - - 0 1','Use your queen and king to push the lone king into the corner.','The queen’s power. Don’t leave the king with no move, or it is a draw (stalemate).','White queen on d1, king on f6. Black king on h8.'],
];
// [title, fen, lines, caption]; checked: castle O-O/O-O-O legal, exd6 legal, a8=Q legal, Ra8#, stalemate.
export const ruleSheet={head:'CHEZZIES · Cheat sheet',h:'Chess Rules on One Page',foot:'Free chess for kids: chezzies.app',blocks:[
 ['1. Setup','rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',['The board has a light square at each player’s right-hand corner. White starts. Put the queen on her own color.','Remember: pawns in front; behind them rook, knight, bishop, queen, king.'],'Starting position.'],
 ['2. How the pieces move',null,['<b>King:</b> one square in any direction.','<b>Queen:</b> any number of squares in any straight line.','<b>Rook:</b> any number of squares, straight along a row or column.','<b>Bishop:</b> any number of squares, diagonally.','<b>Knight:</b> the knight moves in an L shape: two squares one way, one to the side. It jumps over pieces.','<b>Pawn:</b> one square forward (two on its first move). It captures one square diagonally forward.']],
 ['3. Castling','r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1',['The king moves two squares toward a rook. The rook jumps to the other side of the king.','Remember: neither piece may have moved before, and the squares between must be empty.'],'White can castle on either side.'],
 ['4. En passant','4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 2',['A pawn moves two squares and lands beside your pawn. You may capture it as if it had moved one square, but only right away.'],'White pawn on e5, black pawn just moved d7 to d5. White captures on d6.'],
 ['5. Promotion','4k3/P7/8/8/8/8/8/4K3 w - - 0 1',['A pawn that reaches the far edge becomes a queen, rook, bishop, or knight.','Remember: most players choose a queen.'],'White pawn on a7 moves to a8.'],
 ['6. Check, checkmate, stalemate','7k/8/6K1/8/8/8/8/R7 w - - 0 1',['<b>Check:</b> the king is attacked. Move it, block, or capture the attacker.','<b>Checkmate:</b> the king is attacked and cannot escape. The game ends.','<b>Stalemate:</b> it’s your move, you are not in check, and you have no legal move. It’s a draw.'],'White to move. Rook to a8 is checkmate.','7k/5Q2/6K1/8/8/8/8/8 b - - 0 1','Black to move, with no legal move and not in check. That’s stalemate.'],
]};
const by='By the CHEZZIES team · Updated December 2026',
 practice=(lead)=>`${lead} You play against the computer. It’s free, with no ads, and no account is needed to play. Sign up only to save progress. There is no chat with other players. Kids can start from age 3, and the youngest play with an adult.`;
export const batch5En=[
 {slug:'chess-mini-games-for-beginners',title:'Chess Mini-Games for Beginners: 7 Simple Games',h1:'Chess Mini-Games for Beginners: 7 Simple Games',
 meta:by,metaDesc:'Seven short chess games for beginners, with simple rules and what each one teaches. Play them on any board, then practice free on Chezzies.',
 intro:'Short chess games for kids, on just a few pieces. Start before full chess.',puzzle:['checkmate',0],
 sections:[
  ['Seven chess mini-games at a glance','These games use a real board and only a few pieces. Kids learn one move at a time, then move on to full chess.',{top:true,table:['Chess mini-games for beginners',['Game','Pieces','Time','Teaches'],[
   ['Pawn Game','pawns','about 5 min','how pawns move and capture'],
   ['Capture the Piece','rook, knight','about 2 min','spotting a piece nobody guards'],
   ['Rook Mate','king, rook','about 5 min','checkmate with a rook'],
   ['Mini-Board 5×5','all pieces','about 10 min','how pieces work in a small space'],
   ['Knight Race','knight','about 5 min','the knight’s L-shaped move'],
   ['Rook vs Pawns','rook, pawns','about 5 min','how far a rook reaches'],
   ['Queen Corner','king, queen','about 5 min','the queen’s power, and how to avoid stalemate']]]}],
  ['Do we need Chezzies to play these games?','No. Use any chess set. These games are played on a real board.'],
  ['Do kids need to know all the rules first?','No. Each game uses only a few pieces, so kids learn the moves one at a time.'],
  ['Which game should we try first?','Start with the Pawn Game, then Capture the Piece. Both use pieces kids already know.'],
  ['Where to practice',practice('Ready for more? Practice full games in Chezzies.')],
 ],
 boardsNote:'One board for each game. White plays from the bottom, Black from the top.',
 boards:miniGames.map(([n,fen,rule,teach,cap],i)=>[fen,`${i+1}. ${n}`,`<b>Rule:</b> ${rule}<br><b>What it teaches:</b> ${teach}<br>${cap}`]),
 tryTitle:'Try it now: a checkmate challenge from the game',
 keep:'Keep exploring',keepNote:'Free pages for the next step:',links:['how-to-teach-a-child-chess','what-age-to-start-chess','how-to-set-up-a-chessboard']},
 {slug:'chess-rules-cheat-sheet-for-kids',title:'Free Printable Chess Rules for Kids: One-Page Cheat Sheet',h1:'Free Printable Chess Rules for Kids',
 meta:by,metaDesc:'Free printable chess rules for kids on one page: setup, how each piece moves, castling, en passant, promotion, check and mate. Print it now.',
 intro:'Free printable chess rules for kids: one page. Print it, hang it, play.',
 noFooter:true,  // footer and old pages frozen to 26.12
 heroExtra:'<button type="button" class="cta ws-print ws-print-outline">Print sheet</button>',
 sections:[
  ['Where to practice',practice('Try the moves in Chezzies.')+' Prefer words to a sheet? See <a href="/chess-rules-for-kids/">the 10 simple chess rules for kids</a>.'],
  ['Is the cheat sheet free to print?','Yes. It’s free, with no account and no download. Press “Print sheet.”'],
  ['Will it fit on one page?','Yes. It prints on one page, in black and white.'],
  ['Where can kids try the moves?','In Chezzies. Press “Play free” to play against the computer. There is no chat with other players.'],
 ],
 keep:'Keep exploring',keepNote:'Free pages to keep learning:',links:['chess-rules-for-kids','how-do-chess-pieces-move','chess-worksheets-for-kids']},
];
