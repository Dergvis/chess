// Batch 3 (en), hypothesis #391 /chess-strategy-for-kids/ — appseo run 3382 ПОДТВЕРЖДАЮ.
// Ideas 1–3 of the card (center, development, castling) = one idea "A good start" with a link to #361
// (no new wording of its rules). Boards checked with chess.js: scripts/batch3-en.test.mjs (npm test).
const W='CHEZZIES is a free chess adventure game for kids from age 3 (the youngest play with an adult). It runs in a browser on a computer, tablet or phone, with no download and no ads.';
export const strategyBoards=[
 // [fen, label, note, check] — check: SAN move that must be legal in this position (or '' = position only)
 ['r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 5 4','Idea 1: a good start','After 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. O-O: pawns in the center, knight and bishop out, the white king is behind its pawns.','' ],
 ['r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3','Idea 2: look before you move','White’s queen and bishop both aim at f7. Black looks first and blocks the queen with 3… g6. Without that look, 4. Qxf7 is checkmate.','g6'],
 ['4r1k1/5ppp/8/4N3/8/8/5PPP/6K1 b - - 0 1','Idea 3: don’t leave pieces alone','The white knight on e5 has no defender. Black takes it for free: 1… Rxe5.','Rxe5'],
 ['3rk3/5ppp/8/8/8/8/5PPP/R2R2K1 w - - 0 1','Idea 4: trade when you are ahead','White has an extra rook. 1. Rxd8+ Kxd8 trades one pair of rooks. Now White has a rook against no rook, and checkmate is much easier.','Rxd8+'],
 ['4k3/8/4K3/4P3/8/8/8/8 w - - 0 1','Idea 5: king forward, pawn to the end','In the endgame the king is a strong piece. The white king walks in front of its pawn and guides it: 1. Kd6 Kd8 2. e6 Ke8 3. e7 Kf7 4. Kd7, and the pawn becomes a queen.','Kd6'],
];
export const batch3En=[
 {slug:'chess-strategy-for-kids',title:'Chess Strategy for Kids: 5 Simple Ideas | CHEZZIES',h1:'Chess Strategy for Kids',
 meta:'By the CHEZZIES team · Updated December 2026',metaDesc:'Chess strategy for kids in 5 simple ideas with boards: a good start, look before you move, protect pieces, trade when ahead, king in the endgame.',
 intro:'Strategy is a plan for the whole game. Kids need five simple ideas, not memorized moves.',puzzle:['defense',5],
 sections:[
  ['What is chess strategy for kids?','Tactics are short tricks, like a fork or a checkmate in one move. Strategy is the plan around them: where your pieces stand, what you check before each move, and what to do when only a few pieces are left. For a child, five ideas are enough to start.'],
  ['The 5 ideas at a glance','',{table:['5 strategy ideas for kids',['Idea','Why it helps','Quick check'],[
   ['A good start','Pieces are ready to play, the king is safe','Are my pieces out and is my king safe?'],
   ['Look before you move','You stop losing pieces and missing checkmates','What did my opponent’s last move attack?'],
   ['Don’t leave pieces alone','A piece with no defender can be taken for free','Is every piece I own protected?'],
   ['Trade when you are ahead','Fewer pieces make your extra piece count more','Am I ahead? Can I swap equal pieces?'],
   ['King forward in the endgame','With few pieces left, the king helps the pawns','Is my king in front of my pawn?']]]}],
  ['Should kids learn strategy or tactics first?','Tactics first. Short tricks often win kids’ games, so strategy ideas make sense once a child knows checkmate and plays full games.',{note:'Start with: <a href="/chess-puzzles-for-beginners/">chess puzzles for beginners</a>.'}],
  ['How can kids practice strategy at home?','10 to 15 minutes, one idea at a time. Play a game and stop only to ask the quick-check question of that idea. Next week, add the next idea. '+W+' In the Arena, the game’s play mode, kids play full games against computer opponents.',{note:'The full learning path: <a href="/how-to-learn-chess-step-by-step/">how to learn chess step by step</a>.'}],
 ['At what age can kids learn chess strategy?','Most kids are ready once they know how every piece moves and how to checkmate, often around 6 to 8. Younger kids learn the same ideas through games with an adult.'],
  ['Do kids need to memorize openings?','No. Three simple opening rules are enough.',{note:'The rules: <a href="/chess-openings-for-kids/">chess openings for kids</a>.'}],
  ['How can kids practice chess strategy for free?','Play short games and check one idea per move. Free browser games against the computer, like CHEZZIES, let kids practice without an opponent at home.'],
 ],
 boardsNote:'Five boards, one for each idea. White plays from the bottom, Black from the top. How to read the moves: K king, Q queen, R rook, B bishop, N knight, no letter for a pawn; the square comes next (e4, f7); x means captures, + check, # checkmate, O-O castling. 3… means it is Black’s third move.',
 boards:null,
 links:['chess-openings-for-kids','how-to-learn-chess-step-by-step','chess-puzzles-for-beginners']},

 {slug:'chess-for-6-year-olds',title:'Chess for 6-Year-Olds: Can They Play? A First-Week Plan | CHEZZIES',h1:'Chess for 6-Year-Olds',
 meta:'By the CHEZZIES team · Updated December 2026',metaDesc:'Can a 6-year-old play chess? Yes. A free first-week plan in 10-minute lessons: pawns, pieces, checkmate in one, first mini game.',
 intro:'Yes. Six is a good age: with 10-minute lessons, a child can meet every piece in a week.',puzzle:['checkmate',3],
 sections:[
  ['Can a 6 year old play chess?','Yes. At six, most kids can follow rules, wait for their turn and remember how each piece moves. A full game with checkmate usually comes after a few weeks of short lessons and mini games.'],
  ['How to teach a 6 year old to play chess: the first week','One new piece a day, about 10 minutes, then a mini game with only the pieces your child already knows.',{table:['First week of chess at 6',['Day','What you show','Mini game'],[
   ['1','The board and the pawn','Pawn war: only pawns, first to reach the last row wins'],
   ['2','The rook','Rook and pawns against pawns'],
   ['3','The bishop','Bishops and pawns against pawns'],
   ['4','The knight: an L-shape, it can jump','Knight against pawns'],
   ['5','The queen and the king','Queen and pawns against pawns'],
   ['6','Check and checkmate in one move','Checkmate-in-one puzzles'],
   ['7','The whole set','A slow first game, talking through each move']]]}],
  ['What comes after the first week?','Weeks 2 to 4: full games, castling, and a few checkmate puzzles a day. If a game drags on, stop and finish it tomorrow.',{note:'Next steps by age: <a href="/chess-for-7-8-year-olds/">chess for 7 and 8 year olds</a>.'}],
  ['How long should a lesson be at 6?','About 10 to 15 minutes. Stop while your child still wants more: that is what brings them back tomorrow.'],
  ['What if my 6 year old gets upset after losing?','Play mini games where they win often, and lose on purpose sometimes in real games. Praise a good move, not only a win.'],
  ['Is 6 too early or too late for chess?','Neither. Younger kids can start with games and stories; six is when most kids are ready for the real rules.',{note:'Starting younger: <a href="/chess-for-5-year-olds/">chess for 5-year-olds</a>.'}],
  ['Where can a 6 year old play chess for free?','CHEZZIES is a free chess adventure game for kids from age 3 (the youngest play with an adult). It runs in a browser on a computer, tablet or phone: no download, no ads, and no account needed to play (sign up only to save progress). In the Arena, the game’s play mode, kids play full games against computer opponents. There is no chat with other players.'],
 ],
 links:['chess-for-5-year-olds','chess-for-7-8-year-olds','checkmate-in-one-puzzles']},

 {slug:'how-to-learn-chess-as-an-adult',trust:'Free · No sign-up to play · No ads',title:'How to Start Learning Chess as an Adult: A 4-Week Plan | CHEZZIES',h1:'How to Start Learning Chess as an Adult',
 meta:'By the CHEZZIES team · Updated December 2026',metaDesc:'How to start learning chess as an adult beginner: a free 4-week plan, 15–20 minutes a day, what to skip, and how to learn together with your child.',
 intro:'Start with the rules, then checkmate patterns and short games: 15 minutes a day for four weeks is a good start.',puzzle:['fork',1],
 sections:[
  ['How do I start learning chess as an adult?','Learn how the pieces move and what checkmate is, then solve a few easy puzzles every day and play short games. Adults learn the rules fast; what takes time is seeing threats on the board, and puzzles train exactly that.'],
  ['A 4-week plan for adult beginners','',{table:['Learning chess as an adult',['Week','What to learn','Minutes a day'],[
   ['1','How each piece moves, check and checkmate','15'],
   ['2','Simple checkmates: queen and king, rook and king; checkmate-in-one puzzles','15–20'],
   ['3','Tactics: forks, pins, pieces left without a defender','20'],
   ['4','Three opening rules and full games; look at every lost game once','20–30']]]}],
  ['What can an adult beginner skip at first?','Long opening lines, thick theory books and worrying about a rating. In the first month, puzzles and finished games teach more than memorized moves.'],
  ['Can I learn chess together with my child?','Yes, and it works well. Stay one lesson ahead, then let your child show you the new piece: explaining a rule helps both of you remember it. Play mini games with only the pieces you both know.',{note:'For the child’s side: <a href="/how-to-teach-a-child-chess/">how to teach a child chess</a>.'}],
  ['How long does it take an adult to learn chess?','The rules take a day or two. Playing full games without big blunders usually takes a few weeks of daily practice. Getting really good takes years, and that is part of the fun.'],
  ['Is it too late to learn chess as an adult?','No. Many players start as adults. Short daily practice matters more than age.'],
  ['What free resources help adult beginners?','Free puzzle collections for beginners, library chess books with big diagrams, and free browser games against the computer. Pick one puzzle source and one place to play, and stay with them for the month.',{note:'Step-by-step path: <a href="/how-to-learn-chess-step-by-step/">how to learn chess step by step</a>; easy puzzles: <a href="/chess-puzzles-for-beginners/">chess puzzles for beginners</a>.'}],
  ['Can an adult use CHEZZIES?',W+' It is made for kids, so it suits parents who learn next to their child; in the Arena, the game’s play mode, you play full games against computer opponents. No account needed to play; sign up only to save progress.'],
 ],
 links:['how-to-learn-chess-step-by-step','how-to-teach-a-child-chess','chess-puzzles-for-beginners']},
];
const ideaText=[['Idea 1: how should a game start?', 'A good start means your pieces are ready to play and your king is safe. The simple rules are explained in <a href="/chess-openings-for-kids/">chess openings for kids</a>.'], ['Idea 2: what should my child look at before each move?', 'One question: what does my opponent’s last move attack? Asking it every move helps a child notice danger in time. A simple habit at home: before moving, your child points at the piece the opponent just moved and says what it can take.'], ['Idea 3: why protect every piece?', 'A piece with no defender is a free gift. Count it like this: how many of my pieces attack this square, and how many of theirs defend it? If attackers win, the piece is in danger.'], ['Idea 4: when should kids trade pieces?', 'When they are ahead. If you have an extra rook, swap the other pieces one for one: the fewer pieces left, the easier the win. When you are behind, keep pieces on the board and look for chances.'], ['Idea 5: what is the plan in the endgame?', 'When the queens are gone, the king stops hiding. It walks to the center, stands in front of its own pawns and helps them reach the last row, where a pawn becomes a queen.']];
batch3En[0].boards=strategyBoards.map(([fen,,note],i)=>[fen,ideaText[i][0],ideaText[i][1]+' <b>On the board:</b> '+note]);
