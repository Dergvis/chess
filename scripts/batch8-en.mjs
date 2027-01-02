// Batch 8 (en), appseo run 4318, director 203 (23.12): #687 quiz, #688 9–10 year olds, #689 time controls, #690 drawing a board, #691 rating.
// appux ветка 130, 23.12. Boards and "Try it" moves checked with chess.js: scripts/batch8.test.mjs (npm test).
const by='By the CHEZZIES team · Updated December 2026';
const practice='Press Start adventure, at the top or just below. The game opens in your browser: free, no download, no ads. You play against the computer, with no chat with other players. No account needed to play; an account is optional, to save progress. Kids can start from age 3; the youngest play with an adult.';
export const batch8Boards={
 scholar:'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4',
 fork:'r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1',
 start:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
};
const forkTry={title:'Try it',fen:batch8Boards.fork,solution:'d5c7',task:'Move the knight so it attacks the king and the rook at the same time.',hint:'A knight jumps in an L. Find the square that is an L away from both e8 and a8.',answer:'Knight from d5 to c7: check to the king on e8 and an attack on the rook on a8. The king must move, then the knight takes the rook. That is a fork.'};
const mateTry={title:'Try it',fen:batch8Boards.scholar,solution:'h5f7',task:'White to move. Find checkmate in one move.',hint:'Look at f7. Which black piece protects it? Only the king.',answer:'Queen takes on f7: checkmate. The bishop on c4 protects the queen, so the king can’t take her, and it has no free square.'};
export const batch8En=[
 {slug:'chess-quiz-for-kids',title:'Chess Quiz for Kids With Answers: 15 Questions | CHEZZIES',h1:'Chess Quiz for Kids (With Answers)',
 meta:by,metaDesc:'15 easy chess quiz questions for kids with answers: name the piece, how it moves, find checkmate, chess trivia. Count your score at the end.',
 intro:'15 easy chess questions for kids: pieces, moves, checkmate. The answer is right under each question.',puzzle:['checkmate',7],
 noFooter:true,
 sections:[
  ['Quiz 1: Name the piece','Five questions. Say your answer out loud, then read the answer.',{top:true,ol:[
   'Which piece is the tallest and wears a cross on top? <b>Answer:</b> the king.',
   'Which piece looks like a horse? <b>Answer:</b> the knight.',
   'Which piece looks like a castle tower? <b>Answer:</b> the rook.',
   'Which piece has a slit in its head, like a hat? <b>Answer:</b> the bishop.',
   'Which piece do you have 8 of at the start? <b>Answer:</b> the pawn.']}],
  ['Quiz 2: How does it move?','Five more. One point for each right answer.',{ol:[
   'Which piece can jump over other pieces? <b>Answer:</b> the knight, in normal moves.',
   'Which piece moves only diagonally? <b>Answer:</b> the bishop.',
   'Which piece moves one square in any direction? <b>Answer:</b> the king.',
   'Which piece can never move backwards? <b>Answer:</b> the pawn.',
   'Which piece moves like a rook and a bishop together? <b>Answer:</b> the queen.']}],
  ['Quiz 3: Can you find checkmate?','Three board questions. Try the first one on the board right here: tap the queen, then tap the square. Questions 2 and 3 are on the boards at the end.',{try:mateTry}],
  ['Quiz 4: Chess trivia','Two quick facts. <b>How many squares are on a chess board?</b> Answer: 64, 8 rows of 8. <b>Which side moves first?</b> Answer: White always moves first.'],
  ['Answers and score','Count your points out of 15. 13–15: chess star. 8–12: great start, play a few games and try again. Under 8: no problem, everyone starts somewhere; read the <a href="/chess-rules-for-kids/">chess rules for kids</a> and take the quiz again tomorrow.'],
  ['Where to practice next',practice],
 ],
 boardsNote:'Quiz 3, questions 2 and 3. White plays from the bottom.',
 boards:[[batch8Boards.fork,'Question 2: which knight move attacks the king and the rook?','Answer: knight to c7. It gives check and attacks the rook on a8 at the same time. That is called a fork.'],
  [batch8Boards.start,'Question 3: can anyone give checkmate here?','Answer: no. This is the start of the game. Checkmate needs the king attacked with no way out.']],
 keep:'Next: free guides on this site',keepNote:'Free CHEZZIES pages for kids:',links:['checkmate-in-one-puzzles','chess-puzzles-for-kids','chess-rules-for-kids']},

 {slug:'chess-for-9-10-year-olds',title:'Can a 9 or 10 Year Old Play Chess? Yes, Here’s How | CHEZZIES',h1:'Chess for 9–10 Year Olds',
 meta:by,metaDesc:'Can a 9 or 10 year old play chess? Yes. Many kids this age learn all the rules in a few weeks. A 4-week plan, first tactics and a fork puzzle.',
 intro:'Yes. Many kids at 9–10 can learn all the rules in a few weeks and play full games.',puzzle:['fork',4],
 noFooter:true,
 sections:[
  ['What can a 9–10 year old already do?','At this age many children can read the rules alone, remember how all six pieces move, play a full game and think one or two moves ahead. Every child is different. They can also lose a game, look at what went wrong and try again.',{top:true}],
  ['Try it: a fork','A fork is one piece attacking two at once. It is the first trick most kids learn.',{try:forkTry}],
  ['Your first 4 weeks','A simple plan, 15–20 minutes a day.',{ol:[
   '<b>Week 1:</b> how each piece moves and how to set up the board.',
   '<b>Week 2:</b> check, checkmate, and the special moves: castling, en passant, promotion.',
   '<b>Week 3:</b> checkmate in one puzzles, then full games against the computer.',
   '<b>Week 4:</b> first tactics: fork, pin, skewer.']}],
  ['Tactics to learn first: fork, pin, skewer','<b>Fork:</b> one piece attacks two. <b>Pin:</b> a piece can’t move, because a more valuable piece stands behind it. <b>Skewer:</b> the valuable piece is in front, and when it moves, the piece behind is taken.'],
  ['How to keep a 9–10 year old interested','Short sessions, a puzzle a day, and games they can win sometimes. Praise good moves, not only wins. Let them teach a younger brother or sister: explaining a rule can help them remember it.'],
  ['Is 9 or 10 too late to start chess?','No. Kids start at every age, and many start around 9 or 10. What matters is regular play, not the starting age.'],
  ['Where to practice',practice],
 ],
 keep:'Next: free guides on this site',keepNote:'Free CHEZZIES pages for kids:',links:['chess-for-7-8-year-olds','chess-puzzles-for-beginners','chess-rules-for-kids']},

 {slug:'chess-time-controls-for-kids',title:'Chess Time Controls for Kids: Bullet, Blitz, Rapid, Classical',h1:'Chess Time Controls for Kids',
 meta:by,metaDesc:'Chess time controls explained for kids: bullet, blitz, rapid and classical, what “10+5” means, which one a beginner should play, and how to use a chess clock.',
 intro:'A time control is how much time each player gets for the whole game, plus the seconds added after each move (increment).',puzzle:['double-attack',2],
 noFooter:true,
 sections:[
  ['Bullet, blitz, rapid, classical','Roughly: bullet is under 3 minutes for each player, blitz is 3 to 10 minutes, rapid is 10 to 60 minutes, classical is longer. Different sites draw the lines a little differently.',{top:true,table:['Chess time controls',['Name','Time for each player (roughly)','Good for a beginner?'],[
   ['Bullet','under 3 minutes','no, too fast to think'],
   ['Blitz','3 to 10 minutes','later, once moves are easy'],
   ['Rapid','10 to 60 minutes','yes, 10 or 15 minutes is a good start'],
   ['Classical','60 minutes or more','for tournaments']]]}],
  ['What does “10+5” mean?','The first number is minutes for each player. The second is the increment: seconds added to your clock after every move you make. So 10+5 is 10 minutes, plus 5 seconds for each move.'],
  ['Which time control for a beginner?','No clock at all at first. When the rules are easy, try 15+10 or 10+0. Fast games come later: in a blitz game a beginner has little time to think and learn.'],
  ['How to use a chess clock','Four steps.',{ol:['Set the same time for both sides.','Black presses the button, and White’s clock starts.','Make your move, then press your button with the same hand.','If your time runs out, you lose, unless your opponent can’t possibly checkmate you: then it is a draw.']}],
  ['Can you play chess without a clock?','Yes. Most family games have no clock, and for learning this is best: kids can think as long as they need.'],
  ['Where to practice',practice],
 ],
 keep:'Next: free guides on this site',keepNote:'Free CHEZZIES pages for kids:',links:['chess-rules-for-kids','chess-rules-cheat-sheet-for-kids','chess-for-7-8-year-olds']},

 {slug:'how-to-draw-a-chess-board-for-kids',title:'How to Draw a Chess Board for Kids: 6 Easy Steps',h1:'How to Draw a Chess Board (Easy Steps for Kids)',
 meta:by,metaDesc:'How to draw a chess board for kids with a pencil: 6 easy steps, 64 squares, light square bottom right. Plus how to draw a pawn and a rook.',
 intro:'Draw a square, split it into 8 rows and 8 columns, colour every other square. Light square bottom right.',puzzle:['pin',2],
 noFooter:true,
 sections:[
  ['What do you need to draw a chess board?','A pencil, a ruler, an eraser and one dark pencil or felt-tip. Paper with squares (graph paper) makes it even easier.',{top:true}],
  ['How to draw a chess board: 6 steps','Take your time on step 2: the lines must be evenly spaced.',{ol:[
   'Draw a big square, for example 16 × 16 cm.',
   'Mark every 2 cm along the top and the bottom, and draw 7 lines down. Now you have 8 columns.',
   'Do the same on the left and the right side, and draw 7 lines across. Now you have 8 rows.',
   'Count: 8 × 8 = 64 squares.',
   'Colour every other square dark, like a checkerboard, row by row. Start the bottom row with a dark square on the left.',
   'Check the corner: the square bottom right must be light. Then write letters a–h under the board and numbers 1–8 up the left side.']}],
  ['How do you draw the chess pieces? Start with the pawn and the rook','<b>Pawn:</b> a small circle on top of a triangle, on a flat base. <b>Rook:</b> a rectangle with three small squares on top, like a castle tower. Then try the bishop: an oval with a small ball on top and a line across it.'],
  ['Common mistakes','<b>8 lines instead of 7:</b> you get 9 columns; the board has only 8. <b>Two dark squares side by side:</b> the colours must switch every square. <b>Dark square bottom right:</b> turn the board, or start the colouring again.'],
  ['Now set up the pieces','Your drawing is ready to play on. Put the pieces like on the board below, then follow <a href="/how-to-set-up-a-chessboard/">how to set up a chessboard</a>.'],
  ['Where to practice',practice],
 ],
 boardsNote:'Your drawn board should look like this, light square bottom right.',
 boards:[[batch8Boards.start,'The finished board with the pieces','64 squares, letters a–h at the bottom, numbers 1–8 on the left, light square on the bottom right.']],
 keep:'Next: free guides on this site',keepNote:'Free CHEZZIES pages for kids:',links:['which-way-does-a-chess-board-go','how-to-set-up-a-chessboard','chess-rules-for-kids']},

 {slug:'what-is-a-chess-rating-for-kids',title:'What Is a Chess Rating? Elo Explained for Kids',h1:'What Is a Chess Rating? (Elo for Kids)',
 meta:by,metaDesc:'What is a chess rating? A number that shows how strong a player is. It goes up when you win and down when you lose. Elo explained simply, with an example.',
 intro:'A chess rating is a number for how strong you are. Win and it goes up. Lose and it goes down.',puzzle:['defense',3],
 noFooter:true,
 sections:[
  ['How does a chess rating change?','Most ratings use the Elo system, named after Arpad Elo. Beat a stronger player and you gain a lot. Beat a weaker player and you gain a little. Lose to a weaker player and you lose a lot. The table is an example only: real systems change ratings by different amounts, and for young players the change is often bigger, about 20 points.',{top:true,table:['Example: two players, both rated 1000',['','Before','Result','After (roughly)'],[
   ['Anna','1000','wins','1010'],
   ['Ben','1000','loses','990']]]}],
  ['Rating ranges: from beginner to master','Roughly, for FIDE ratings. Online sites use their own numbers, so a rating on one site is not the same as on another.',{table:['Chess rating ranges (roughly)',['Rating','Who'],[
   ['under 1000','beginner'],['1000–1600','improving player'],['1600–2000','strong club player'],['2000–2300','expert'],['2300 and up','master level']]]}],
  ['Chess titles: GM, IM, FM','Titles are given by FIDE, the world chess federation. To get one you need a high rating and good tournament results. Grandmaster (GM) needs a rating of at least 2500, International Master (IM) 2400, FIDE Master (FM) 2300. For GM and IM you also need good results in tournaments, called norms.'],
  ['Do you need a rating to learn chess?','No. A rating is for tournaments and online games against people. To learn, you just need to play and solve puzzles.'],
  ['Why do beginners have different ratings online?','Each site picks its own starting number, often somewhere between 400 and 1500, and the number then moves with your results. Don’t compare a new rating with a friend’s on another site.'],
  ['Where to practice',practice],
 ],
 keep:'Next: free guides on this site',keepNote:'Free CHEZZIES pages for kids:',links:['chess-rules-for-kids','chess-puzzles-for-beginners','chess-for-7-8-year-olds']},
];
