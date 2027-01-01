// Batch 11 (en), appseo 24.12, director 203 01.01: #735 tournaments, #736 board size, #737 draws, #738 tips, #739 interactive books, #740 two players.
// appux ветка 130, 01.01.2027. Facts: knowledge/seo-analytics/chezzies-app/drafts/facts-20270101.md. Boards: scripts/batch11.test.mjs.
const by='By the CHEZZIES team';
export const practice11=(lead='')=>`${lead?lead+' ':''}Press Play free below. The game opens in your browser: free, no download, no ads. You play against the computer, starting with easy opponents. There is no chat with other players. No account needed to play. A parent can create a free account to save progress. Ages 3+; at first, play with an adult.`;
export const batch11Boards={
 start:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
 empty:'8/8/8/8/8/8/8/8 w - - 0 1',
 stalemate:'7k/5Q2/6K1/8/8/8/8/8 b - - 0 1',
 kings:'8/8/3k4/8/8/4K3/8/8 w - - 0 1',
 notStalemate:'7k/8/6K1/8/8/8/5Q2/8 w - - 0 1',
 forkQueen:'2q3k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1',
};
const B=batch11Boards;
const common={meta:by,keep:'Play free',playName:'Play free',tryTitle:'Try it now: a puzzle from the CHEZZIES game',noFooter:true};
export const batch11En=[
 {slug:'chess-tournaments-for-kids',title:'Chess Tournaments for Kids: Age Limits and First Steps',h1:'Chess Tournaments for Kids',...common,
 metaDesc:'Is there an age limit for a chess tournament? How kids’ events are split by grade and age, how to find a first one, and how to tell if your child is ready.',
 intro:'Kids’ chess tournaments are usually grouped by grade or age.',puzzle:['checkmate',2],
 sections:[
  ['Is there an age limit for a chess tournament?','It depends on the event. In the United States, US Chess national school events set a <b>maximum</b> age for each grade. Pre-K (preschool) children play in the kindergarten section. Local events set their own rules, so read the event page before you sign up.',{top:true}],
  ['What age groups do kids’ tournaments have?','Names differ from event to event. These are the common ones.',{table:['',['Group','Who plays','What to expect'],[
   ['K–1, K–3, K–5','school grades, used at US Chess national elementary events','children of a similar grade play each other'],
   ['Under 8, 10, 12','age groups, used at FIDE world events for young players','each child plays in the group for their age'],
   ['Unrated or beginner','players with no rating yet','for players without a rating'],
   ['Open','any age','adults may play too']]]}],
  ['School, club or open tournament: which one first?','A school or club event is the gentlest start: familiar faces and a place your child knows. An open tournament mixes ages and levels, so keep it for later.'],
  ['How do you find a chess tournament for kids?','Start close to home.',{ol:[
   'Ask the school: is there a chess club, an after-school program or a school tournament?',
   'Ask a local chess club or library about a beginner event.',
   'In the United States, check the US Chess website. In other countries, look for the national chess federation.']}],
  ['Is my child ready for a first tournament?','If you can say yes to these, your child can try.',{ul:[
   'Knows how every piece moves.','Knows check, checkmate and stalemate.','Can finish a full game without help.','Can sit quietly for one game.','Can lose a game and still want to play the next one.']}],
  ['How do you prepare for the first tournament?','Three small steps are enough.',{ol:[
   '<b>Play full games.</b> Short games against the computer or the family, from the first move to the last.',
   '<b>Practice “touch move.”</b> In tournament chess, if you touch your own piece on purpose, you must move it if you can.',
   '<b>Ask the organizer.</b> What to bring, how long it lasts, whether kids write down their moves, and where parents wait.']}],
  ['Does a child need a rating to play?','Not always. A rating is a number that shows how strong a player is. Some events have a section for players with no rating. Check the sign-up page.'],
  ['Where to practice',practice11('Get used to full games first.')],
 ],links:['chess-clubs-for-kids','what-is-a-chess-rating-for-kids','chess-time-controls-for-kids']},

 {slug:'chess-board-size-and-parts',title:'Chess Board Size and Parts: 8×8, 64 Squares, Names',h1:'The Chess Board: Size, Squares and Names',...common,
 metaDesc:'A chess board has 8 rows and 8 columns: 64 squares, 32 light and 32 dark. Standard square size, the names of ranks, files and diagonals, and a short quiz.',
 intro:'A chess board is square, with 64 squares: 32 light, 32 dark. Tournament squares: about 5–6 cm (2–2.5 in) wide.',puzzle:['checkmate',3],
 boards:[[B.start,'A chess board with all its pieces','Letters a–h name the columns. Numbers 1–8 name the rows. The white king starts on e1.']],
 sections:[
  ['What is the standard size of a chess board?','On tournament boards each square is about 5–6 cm (2 to 2.5 inches) wide. The world chess federation, FIDE, gives 5–6 cm. So the playing area is about 40–48 cm (16–20 inches) on each side, plus the border.',{top:true,table:['',['Board','One square','Good for'],[
   ['Tournament','about 5–6 cm (2–2.5 in)','club and tournament games'],
   ['Home','varies, check the box','family games on a table'],
   ['Travel','varies, check the box','trips']]],note:'For a young child, pick big pieces that are easy to hold.'}],
  ['What are the parts of a chess board called?','Four names are enough.',{ul:[
   '<b>Rank:</b> a row from left to right. There are 8, numbered 1–8.',
   '<b>File:</b> a column from one player to the other. There are 8, with letters a–h.',
   '<b>Diagonal:</b> a slanted line of squares of one color. Bishops move along it.',
   '<b>Square:</b> one box. Its name is the file plus the rank, for example e4.']}],
  ['How many light and dark squares are there?','32 light and 32 dark. The colors take turns, so two squares side by side are never the same color.'],
  ['What shape is a chess board?','A square. It is an 8×8 grid: a big square made of 64 small squares. In math class it is a good example of a square, a quadrilateral with four equal sides and four right angles.'],
  ['What are the chess board pieces called?','King, queen, rook, bishop, knight and pawn. Each player has 16: one king, one queen, two rooks, two bishops, two knights and eight pawns.'],
  ['Quiz: name the board parts','Say your answer, then read ours.',{ol:[
   'How many squares are on the board? <b>Answer:</b> 64.','What is a row called? <b>Answer:</b> a rank.','What is a column called? <b>Answer:</b> a file.','Column e, row 4: what is the square’s name? <b>Answer:</b> e4.','What color is the corner square on your right? <b>Answer:</b> light.']}],
  ['Where to practice',practice11('Now use the board.')],
 ],links:['which-way-does-a-chess-board-go','how-to-set-up-a-chessboard','how-many-squares-can-chess-pieces-move']},

 {slug:'can-you-draw-a-game-of-chess',title:'Can You Draw a Game of Chess? 5 Ways It Ends in a Draw',h1:'Can a Chess Game End in a Draw?',...common,
 metaDesc:'Yes, a chess game can end in a draw: stalemate, agreement, the same position three times, the 50-move rule, or not enough pieces. Simple rules with boards.',
 intro:'Yes. A chess game can end in a draw: stalemate, agreement, repetition, the 50-move rule or too few pieces.',puzzle:['checkmate',4],tryTitle:'Now try to win: a puzzle from the CHEZZIES game',
 boards:[[B.stalemate,'Stalemate: Black to move','The black king is not in check, but it has no legal move. Stalemate: the game is a draw.'],[B.kings,'King against king','Two kings can never checkmate each other. The game is a draw.']],
 sections:[
  ['What are the 5 ways to draw in chess?','Here they are in one table.',{top:true,table:['',['Draw','What it means'],[
   ['Stalemate','the player to move has no legal move and is not in check'],
   ['Agreement','both players agree to a draw'],
   ['Same position three times','a player can claim a draw when the same position comes up a third time'],
   ['50-move rule','a player can claim a draw after 50 moves by each side with no capture and no pawn move'],
   ['Not enough pieces','nobody can ever give checkmate, for example king against king']]]}],
  ['What is stalemate, and how do you avoid it?','Stalemate happens when you leave the other king with no move but forget to give check. Before you move, ask: “Can the other side still move?” Try it here: one queen move wins, but a careless one is stalemate.',{try:{title:'Checkmate, not stalemate',fen:B.notStalemate,solution:'f2f8',task:'White to move. Give checkmate. Careful: some moves are stalemate!',hint:'The queen must give check on the top row.',answer:'Queen to f8: checkmate. Queen to f7 or a2 would be stalemate: no check, and no move for Black.'}}],
  ['Can you ask for a draw?','Yes, you can offer a draw. In a tournament you make your move, offer the draw, then press the clock. Your opponent can say yes or no. Some events do not allow early draws.'],
  ['Is three times the same position always a draw?','No. Under FIDE rules a player has to claim it. If the same position comes up five times, the game is a draw without a claim.'],
  ['What is the 50-move rule in simple words?','If each player makes 50 moves with no capture and no pawn move, a player can claim a draw. At 75 such moves each, FIDE rules make it a draw without a claim, unless the last move was checkmate.'],
  ['How many points is a draw worth?','Usually a win is 1 point, a draw is ½ and a loss is 0. So a draw is better than a loss. If you are losing, look for stalemate!'],
  ['Where to practice',practice11('Learn to finish the game with checkmate.')],
 ],links:['how-to-play-chess-for-kids','checkmate-in-one-puzzles','chess-rules-for-kids']},

 {slug:'chess-tips-for-beginners-kids',title:'Chess Tips for Beginners: 10 Easy Tricks for Kids',h1:'Chess Tips and Tricks for Beginners',...common,
 metaDesc:'10 chess tips for beginners in simple words: control the center, develop your pieces, castle early, keep the queen home and check that every piece is protected.',
 intro:'10 chess tips for beginners, in simple words. Before every move, check that no piece can be taken for free.',puzzle:['checkmate',5],
 sections:[
  ['10 chess tips for beginners','Start with the first three. Add one new tip each week.',{top:true,ol:[
   '<b>Look before you move.</b> Can anything be taken for free? Yours or theirs.',
   '<b>Start in the center.</b> Pieces in the middle reach more squares.',
   '<b>Bring out knights and bishops early.</b> Pieces at home don’t help.',
   '<b>Castle early.</b> Your king hides, and a rook joins the game.',
   '<b>Keep the queen home at first.</b> If she comes out early, smaller pieces can chase her.',
   '<b>At the start, move a new piece each time.</b> Don’t keep moving the same one.',
   '<b>Count the points.</b> Pawn 1, knight 3, bishop 3, rook 5, queen 9.',
   '<b>Ask “why?”</b> Every move your opponent makes has a reason. Find it.',
   '<b>When you are ahead, trade pieces.</b> Fewer pieces make winning easier.',
   '<b>Finish with checkmate.</b> Learn one simple checkmate and use it.']}],
  ['Trick to learn first: the fork','A fork is one piece attacking two at once. Often your opponent can save only one.',{try:{title:'Fork',fen:B.forkQueen,solution:'d5e7',task:'Move the knight so it attacks the king and the queen at the same time.',hint:'Find the square that is one knight jump away from both g8 and c8.',answer:'Knight to e7: check to the king and an attack on the queen. The king must move, then the knight takes the queen.'}}],
  ['What is a good first move for beginners?','Move the pawn in front of your king two squares (e4), or the pawn in front of your queen two squares (d4). Both take space in the center and open the way for a bishop.'],
  ['What mistakes do beginners make most?','These four come up again and again.',{ul:[
   'Leaving a piece where it can be taken for free.','Moving the queen out too soon.','Forgetting to castle.','Moving fast without looking at the other side’s last move.']}],
  ['How do you get better at chess as a beginner?','Three small habits.',{ol:['Solve two or three short puzzles.','Play one full game.','After the game, find one move you would change.']}],
  ['Where to practice',practice11('Pick one tip and try it in a game.')],
 ],links:['chess-strategy-for-kids','chess-openings-for-kids','checkmate-in-one-puzzles']},

 {slug:'interactive-chess-books-for-little-kids',title:'Interactive Chess Books for Little Kids: Light-Up and Play',h1:'Interactive Chess Books for Little Kids',...common,trust:'Our chess game: ages 3+ · Free · No sign-up to play · No ads',
 metaDesc:'What light-up and touch-and-trace chess books teach little kids, what to check before you buy, and a free way to try the same moves on a screen.',
 intro:'Interactive chess books show how pieces move with lights, buttons or paths to trace with a finger.',puzzle:['checkmate',6],
 sections:[
  ['What is an interactive chess book?','A book where the child does something on the page: presses a button, follows a light or traces a move with a finger. It teaches the first step, how each piece moves. It does not replace a real game.',{top:true}],
  ['What kinds are there?','Three examples, from shop and publisher pages. We have not tested them.',{table:['',['Book','What the child does','Age on the listing'],[
   ['“Chess Fun for Little Ones”','presses a big button; lights show how a piece moves; runs on batteries','3–7'],
   ['“Baby Plays Chess” (Little Bee Books)','traces the moves with a finger in a board book','2–5'],
   ['“My First Chess Book” (Clever Publishing)','looks at a board book about the chess pieces','2–4']]],note:'Ages come from shops and publishers and can differ from one page to another.'}],
  ['What should you check before you buy?','A short list.',{ul:[
   'The age on the book itself, not only on the shop page.','Batteries: which ones, and is the battery cover screwed shut?','Small parts, if a younger child lives at home.','Thick pages for small hands.','Does it show real chess moves, or only pictures of pieces?']}],
  ['Is “Chess Fun for Little Ones” good? Where are the reviews?','We have not tested it, so we don’t rate it. Shops describe a book with 24 colored lights and one large button. For opinions, read buyers’ reviews on the shop page, and look for ones that name the child’s age.'],
  ['Book, board or free game?','They teach different things, and they work well together.',{table:['',['What','What it teaches','What you need'],[
   ['Interactive book','how each piece moves','a parent next to the child'],
   ['Real board','setting up, taking turns','a chess set and a partner'],
   ['Free browser game','moves, puzzles, a full game against the computer','a phone, tablet or computer']]]}],
  ['Are light-up chess books good for babies?','The books above are listed for ages 2 and up, not for babies. Check the age and safety warnings on the product, and keep batteries and small parts away from little ones. Learning the moves comes later, as a game with an adult.'],
  ['Where to practice',practice11('Try the moves for free, together.')],
 ],links:['chess-books-for-kids','chess-for-4-year-olds','teach-chess-to-toddlers']},

 {slug:'how-to-play-chess-with-two-players',title:'How to Play Chess With 2 Players: Board, Turns, Rules',h1:'How to Play Chess With Two Players',...common,
 metaDesc:'How two people play chess on one board: what you need, how to set up, whose turn it is, and how the game ends. Plus how to practice alone first.',
 intro:'Two players share one board. White moves first, then you take turns.',puzzle:['checkmate',8],tryTitle:'Practice alone: a puzzle from the CHEZZIES game',trust:'Our chess game: you against the computer · Ages 3+ · Free · No ads',
 boards:[[B.start,'The board at the start of a game','White sits at the bottom, Black at the top. Each player has a light square in the right-hand corner.']],
 sections:[
  ['How do two people play chess?','You need one board, 32 pieces and a table. Each player gets 16 pieces of one color.',{top:true,ol:[
   '<b>Choose colors.</b> Hide a white pawn in one hand and a black pawn in the other. Your friend picks a hand.',
   '<b>White moves first.</b> Then Black, then White: one move each time.',
   '<b>To capture,</b> land on the other player’s piece and take it off the board.',
   '<b>In check?</b> Your king is attacked. You must get it out of check on this move.',
   '<b>Checkmate ends the game.</b> The king is attacked and has no way out. The game can also end in a draw.']}],
  ['How do you set up the board for two?','Put the board between you with a light square in each player’s right-hand corner. Back row from the corners: rook, knight, bishop; then the queen and king. The queen stands on her own color. Pawns stand in front.'],
  ['What makes a friendly game go well?','Agree on three things before the first move.',{ul:['Can we take a move back? For beginners, yes.','Do we say “check” out loud? It helps younger kids.','How long do we play? Ten or fifteen minutes is fine for a first game.']}],
  ['Can we play two-player chess offline?','Yes. A real board needs no internet, no screen and no account. It is the easiest way for two people to play at home, in class or on a trip.'],
  ['Can I play chess online with a friend on CHEZZIES?','No. On CHEZZIES your opponent is always the computer. There is no two-player game and no chat with other players. To play a friend, sit down at a real board together.'],
  ['What if one player is much better?','Give the beginner a head start: the stronger player begins without the queen, or without a rook. Switch colors after each game.'],
  ['Where to practice',practice11('Learn the moves alone, then challenge a friend at a real board.')],
 ],links:['how-to-set-up-a-chessboard','how-to-play-chess-for-kids','can-you-draw-a-game-of-chess']},
];
