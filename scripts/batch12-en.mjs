// Batch 12 (en), appseo 01.01 (#808, #809 merged with #817, #810–813, #818). appux ветка 130, 01.01.2027.
// Facts: knowledge/seo-analytics/chezzies-app/drafts/facts-20270101.md. Boards: scripts/batch12.test.mjs.
const practice=(lead='')=>`${lead?lead+' ':''}Press Play free below. The game opens in your browser: free, no download, no ads. You play against the computer, starting with easy opponents. There is no chat with other players. No account needed to play. A parent can create a free account to save progress. Ages 3+; at first, play with an adult.`;
const common={meta:'By the CHEZZIES team',keep:'Play free',playName:'Play free',tryTitle:'Try it now: a puzzle from the CHEZZIES game',noFooter:true};
export const batch12Boards={
 backRankRook:'7k/6pp/8/8/8/8/6PP/4R1K1 w - - 0 1',
 kingHelps:'6k1/8/6K1/8/8/8/8/R7 w - - 0 1',
 queenHelps:'7k/8/5K2/8/8/8/6Q1/8 w - - 0 1',
 queenRow:'6k1/5ppp/8/8/8/8/1Q3PPP/6K1 w - - 0 1',
 fork:'r3k3/pp6/8/3N4/8/8/5PPP/6K1 w - - 0 1',
 pin:'4k3/pp3ppp/2n5/8/8/8/PP3PPP/4KB2 w - - 0 1',
 skewer:'4q3/8/8/4k3/8/8/5PPP/R5K1 w - - 0 1',
 discovered:'4k3/5ppp/q7/8/4N3/8/5PPP/4R1K1 w - - 0 1',
 backRank:'6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
};
const B=batch12Boards,t=(title,fen,solution,task,hint,answer)=>({try:{title,fen,solution,task,hint,answer}});
export const batch12En=[
 {slug:'can-you-play-chess-by-yourself',title:'Can You Play Chess by Yourself? 5 Ways to Learn Solo',h1:'Can You Play Chess Alone?',...common,
 metaDesc:'Yes, you can play chess alone: solve puzzles, play the computer, or play both sides of one board. 5 ways, 3 checkmate puzzles to try and a simple week plan.',
 intro:'Yes. Solve puzzles, play the computer, or play both sides on one board.',puzzle:['checkmate',2],tryTitle:'Try it now: a puzzle from the CHEZZIES game',
 sections:[
  ['5 ways to play chess by yourself','Pick one for today.',{top:true,table:['',['Way','What it trains'],[
   ['Play the computer','full games, from the first move to the last'],['Solve puzzles','seeing checkmates and tricks'],['Play both sides','looking at the board from the other side'],['Replay an old game','understanding why each move was made'],['Practice one checkmate','finishing a game you are winning']]]}],
  ['How do you play both sides on one board?','You need one board and a set of pieces.',{ol:['Set up all the pieces.','Make a move for White.','Walk around the table, or turn the board.','Now you are Black. Find the best move for Black, and be fair!','Keep switching until checkmate or a draw.']}],
  ['Puzzle 1: the king is stuck','Three checkmate puzzles you can solve alone. Tap the piece, then the square.',t('Checkmate',B.backRankRook,'e1e8','White to move. Find checkmate in one move.','The black king is behind its own pawns. Look at the top row.','Rook to e8: checkmate. The pawns block the king, and the rook covers the top row.')],
  ['Puzzle 2: the king helps','Your king can help too.',t('Checkmate',B.kingHelps,'a1a8','White to move. Find checkmate in one move.','Your king already covers the three squares in front of the black king.','Rook to a8: checkmate. The rook covers the top row, and the white king covers the row below.')],
  ['Puzzle 3: the protected queen','The queen can stand next to the king if a friend protects her.',t('Checkmate',B.queenHelps,'g2g7','White to move. Find checkmate in one move.','Which square next to the black king does your king protect?','Queen to g7: checkmate. The white king protects the queen, so the black king can’t take her.')],
  ['What is solo chess?','Solo chess is also the name of a one-player puzzle: every move must be a capture, until one piece is left. The exact rules depend on the site or app. It is a puzzle, not a normal game of chess.'],
  ['Can you teach yourself to play chess?','Yes. Learn the moves first, then checkmate, then short games. A simple week alone:',{ul:['<b>Days 1–2:</b> how the pieces move.','<b>Days 3–4:</b> two or three checkmate puzzles a day.','<b>Days 5–6:</b> one game against the computer each day.','<b>Day 7:</b> play both sides, or show someone what you learned.']}],
  ['Where to practice',practice('The computer is always ready for a game.')],
 ],links:['how-to-learn-chess-step-by-step','play-chess-against-computer-for-kids','checkmate-in-one-puzzles']},

 {slug:'is-chess-hard-to-learn',title:'Is Chess Hard to Learn? An Honest Answer for Beginners',h1:'Is Chess Hard to Learn?',...common,
 metaDesc:'Is chess a hard game? The rules are quick to learn; playing well takes practice. What is easy, what is hard, and three small steps to start.',
 intro:'The rules are not hard. Playing well takes time, and that is the fun part.',puzzle:['checkmate',3],
 sections:[
  ['What is easy and what is hard in chess?','Most of the hard things come later.',{top:true,table:['',['Part of chess','Easy or hard?','Why'],[
   ['How the pieces move','easy','only six kinds of pieces'],['Check','easy','the king is attacked'],['The knight’s move','a little hard','it moves in an L and can jump'],['Checkmate','takes practice','the king is in check and has no way out'],['Castling and en passant','takes practice','special moves with extra rules'],['Planning ahead','hard','your opponent has ideas too']]]}],
  ['Is chess hard for kids?','Learning the moves is not hard for kids. Start with one piece at a time. Sitting still and losing are harder, so keep games short and friendly.'],
  ['Why does chess feel hard at first?','There are many pieces and a lot of choices on every move. It gets easier when you look at one question at a time: “Is anything in danger?” Then: “Can I take something?”'],
  ['Is chess the hardest game to play?','Not to start: the rules are simple. Good play goes very deep, and nobody can measure which game is the hardest. You don’t need to master it to enjoy it: two beginners can have a great game.'],
  ['How do you start without getting stuck?','Three small steps.',{ol:['<b>Learn one piece a day.</b> Start with the rook: it only goes straight.','<b>Solve one-move checkmates.</b> You see how a game ends.','<b>Play short games with an easy opponent.</b> Mistakes are fine.']}],
  ['Do you need to be good at math to play chess?','No. You need to look carefully and be patient. Counting to nine is enough to know what the pieces are worth.'],
  ['Where to practice',practice('Start with one easy step.')],
 ],links:['how-do-chess-pieces-move','chess-rules-for-kids','how-to-learn-chess-step-by-step']},

 {slug:'how-long-does-it-take-to-learn-chess',title:'How Long Does It Take to Learn Chess? A Realistic Plan',h1:'How Long Does It Take to Learn Chess?',...common,
 metaDesc:'How quickly can you learn chess? The moves take adults a lesson or two; confident play takes months. A realistic plan by stage, and how to learn faster.',
 intro:'Adults can learn the chess moves in a lesson or two, little kids in weeks. Confident play takes months.',puzzle:['checkmate',4],
 sections:[
  ['How long does each stage take?','These are rough numbers from us, not a rule. One session is 10–15 minutes.',{top:true,table:['',['Stage','What you can do','Roughly'],[
   ['1. The moves','move and capture with every piece','1–2 sessions for an adult, more for a little child'],['2. Check and checkmate','know when the game is over','2–4 more sessions'],['3. First full games','play from start to finish','the first few weeks'],['4. Simple tricks','spot forks and pieces left unprotected','1–3 months'],['5. Confident play','have a plan and finish a won game','several months or more']]]}],
  ['How can you learn chess faster?','Short and often beats long and rare.',{ol:['<b>Practice a little most days.</b> Ten minutes is enough.','<b>Learn checkmate early.</b> Then every game has a goal.','<b>Solve easy puzzles.</b> The same patterns come back in real games.','<b>Look at one mistake after each game.</b> Only one.']}],
  ['Can you learn chess in one day?','Adults can learn how the pieces move and play a first, slow game. Remembering it all takes a few more days.'],
  ['How long does it take a child to learn chess?','Little kids often need one piece per session, so the moves can take a few weeks. Older kids usually go faster. Let the child set the speed.'],
  ['Do adults learn chess more slowly than kids?','Not at the start. Adults often learn the rules faster because they can read them. What matters most later is regular practice.'],
  ['When are you “good” at chess?','There is no finish line. A nice first goal: play a full game without forgetting a rule, and win once by checkmate.'],
  ['Where to practice',practice('Ten minutes a day is a good start.')],
 ],links:['how-to-learn-chess-step-by-step','how-to-learn-chess-as-an-adult','chess-for-beginners-online']},

 {slug:'learn-chess-on-duolingo',title:'Can You Learn Chess on Duolingo? What to Expect',h1:'Can You Learn Chess on Duolingo?',...common,
 metaDesc:'Yes, Duolingo has a free chess course. How to add it, whether you can learn chess and Spanish together, who it suits and what to practice next.',
 intro:'Yes. Duolingo has a free chess course for beginners, on phones and on the web.',puzzle:['checkmate',5],tryTitle:'Try a checkmate now: a puzzle from the CHEZZIES game',
 sections:[
  ['What is the Duolingo chess course?','Duolingo added chess in June 2025. A character named Oscar is the coach. It starts with how each piece moves. There are step-by-step lessons, puzzles and short matches with Oscar. Duolingo says the course is free, like its language courses.',{top:true,note:'We checked these facts on duolingo.com in January 2027; the app can change. CHEZZIES is a separate game and is not connected with Duolingo.'}],
  ['How do you start chess on Duolingo?','Duolingo describes it like this.',{ol:['Open the app and tap the flag of your current course.','Tap the rectangle with the plus sign.','Pick Chess from the list of courses.','Choose your level. Not sure? Take the placement test or play a practice match with Oscar.']}],
  ['Can you learn chess and Spanish on Duolingo at the same time?','Yes. Languages, math, music and chess are in one place, and you can switch between courses. A lesson in any subject counts toward the same daily streak.'],
  ['Who do you play against?','You can play Oscar, invite a friend, or be matched with another learner. Parents: if your child plays there, check the account and privacy settings together first.'],
  ['Who is it good for?','It suits you if you already use Duolingo, like short lessons and want to start from zero. If you want to read long explanations, choose a book or a guide as well.'],
  ['What else should you practice besides Duolingo?','Add two things.',{ul:['<b>Full games,</b> from the first move to checkmate, against a computer or a person.','<b>A real board</b> with a friend or family.']}],
  ['How is CHEZZIES different?','CHEZZIES is a free chess adventure for kids from 3, with puzzles and full games. It opens in a browser, and the opponent is always the computer.'],
  ['Where to practice',practice('Want a full game after your lesson?')],
 ],links:['chess-for-beginners-online','learn-chess-for-kids','how-do-chess-pieces-move']},

 {slug:'do-chess-puzzles-make-you-better',title:'Do Chess Puzzles Make You Better? Benefits and Limits',h1:'Do Chess Puzzles Make You Better?',...common,
 metaDesc:'Yes, chess puzzles train you to see checkmates and tricks, but they don’t replace full games. What puzzles teach, how many to solve and how to help a child.',
 intro:'Yes. Puzzles train your eye for tricks. But they don’t replace full games.',puzzle:['checkmate',6],tryTitle:'Now a harder one: a puzzle from the CHEZZIES game',
 sections:[
  ['What do chess puzzles teach, and what don’t they?','Use both puzzles and games.',{top:true,table:['',['Puzzles help with','Puzzles don’t teach'],[
   ['seeing checkmate in one or two moves','how to start a game'],['spotting forks and pins','how to make a plan'],['checking what the other side can do','using your time well'],['remembering patterns','staying calm in a long game']]]}],
  ['Try one: what a puzzle looks like','One position, one best move. Tap the piece, then the square.',{top:true,...t('Checkmate',B.queenRow,'b2b8','White to move. Find checkmate in one move.','The black king has no way out past its own pawns.','Queen to b8: checkmate. The queen covers the whole top row, and the pawns block the king.')}],
  ['How many chess puzzles should you do a day?','A few, solved slowly. For a child, we suggest two to five easy puzzles. Stop while it is still fun.'],
  ['How do you solve a puzzle the right way?','Ask the same questions every time.',{ol:['Whose move is it?','Is a king in danger?','Which checks and captures are there?','What will the other side answer?','Only now make your move.']}],
  ['How do you solve puzzles with a child?','Let the child move first. If it is wrong, ask “What can the king do now?” and try again. Don’t show the answer too soon. Say the idea out loud: “The rook covers the whole row.”'],
  ['Puzzles or games: which is better?','Both. Solve a few puzzles, then play one full game and look for the same pattern.'],
  ['Where to practice',practice('Solve a few, then play a game.')],
 ],links:['chess-puzzles-for-beginners','chess-puzzles-for-kids','checkmate-in-one-puzzles']},

 {slug:'best-free-chess-puzzle-apps',title:'Best Free Chess Puzzle Apps: Online and Offline',h1:'Best Free Chess Puzzle Apps',...common,
 metaDesc:'Free chess puzzle apps compared: daily limits, offline puzzles, iOS and Android. Checked on official pages: Lichess, Chess.com and ChessKid.',
 intro:'Lichess puzzles are free, with no daily limit. Chess.com and ChessKid give three free puzzles a day.',puzzle:['checkmate',7],tryTitle:'Solve one right here',
 sections:[
  ['Free chess puzzle apps compared','We checked the official pages in January 2027. Apps change, so look at the store page before you install.',{top:true,table:['',['App','Free puzzles','Offline puzzles','Where'],[
   ['Lichess','unlimited; all features are free, no ads','yes, its store page says so','iOS, Android, web'],['Chess.com','3 a day on a free account; paid plans are unlimited','not stated; you can play the computer offline','iOS, Android, web'],['ChessKid','3 a day; Gold members are unlimited','not stated; you can play the computer offline','iOS, Android, web']]],note:'We make CHEZZIES, a chess game for kids. It is not an app: it runs in a browser, so it is not in this table. ChessKid is a trademark of its owner. CHEZZIES is not affiliated with ChessKid, Chess.com or Lichess.'}],
  ['Which chess puzzle app is free without a limit?','Lichess. It is run by a non-profit, and its puzzles have no daily limit and no paid plan.'],
  ['Which chess puzzle app works offline?','Lichess says you can solve puzzles online or offline. Try it before a trip: open the app at home, then turn off the internet and check.'],
  ['Which one is made for kids?','ChessKid is made for children. Its store page says kids can chat in games only with their parents, with no other free chat. Chess.com and Lichess are general chess sites, not made only for children.'],
  ['How do you choose?','Start with what matters most to you.',{ul:['<b>For a child:</b> ChessKid is made for kids.','<b>Without the internet:</b> Lichess says its puzzles work offline.','<b>More than three puzzles a day for free:</b> Lichess.']}],
  ['Can kids solve puzzles without an app?','Yes. CHEZZIES has {count} free puzzles on its site, with hints and answers, and a chess adventure in the browser. You need the internet for it.'],
  ['Where to practice',practice('No app to install.')],
 ],links:['chess-puzzles-for-kids','do-chess-puzzles-make-you-better','checkmate-in-one-puzzles']},

 {slug:'chess-tactics-for-kids',title:'Chess Tactics for Kids: 5 First Tricks to Learn',h1:'Chess Tactics for Kids',...common,
 metaDesc:'The first chess tactics for kids: fork, pin, skewer, discovered attack and back-rank mate. Each one in simple words, with a board to try.',
 intro:'The first chess tactics for kids are the fork, pin, skewer, discovered attack and back-rank mate.',puzzle:['fork',2],tryTitle:'Try it now: a fork from the CHEZZIES game',
 sections:[
  ['What are chess tactics?','A tactic is a short trick that helps you win a piece or the game, usually in one to three moves. Learn them in this order.',{top:true,table:['',['Trick','In one sentence'],[
   ['Fork','one piece attacks two'],['Pin','a piece can’t move, because the king is behind it'],['Skewer','the big piece must move, and you take the one behind it'],['Discovered attack','one piece moves away, and the piece behind it attacks'],['Back-rank mate','the king is stuck behind its own pawns']]]}],
  ['1. Fork: attack two at once','Knights are great at this. Tap the piece, then the square.',t('Fork',B.fork,'d5c7','Move the knight so it attacks the king and the rook at the same time.','Find the square that is one knight jump from both e8 and a8.','Knight to c7: check to the king and an attack on the rook. The king must move, then the knight takes the rook.')],
  ['2. Pin: stop a piece','Aim your bishop or rook at a piece that has its king behind it.',t('Pin',B.pin,'f1b5','Pin the black knight to its king.','Put the bishop on the same diagonal as the knight and the king.','Bishop to b5: the knight on c6 is pinned. If it moved, its king would be in check, so it may not move.')],
  ['3. Skewer: the big one runs, the next one falls','It is a pin the other way round.',t('Skewer',B.skewer,'a1e1','Attack the king so you can take the queen behind it.','The king and the queen stand in the same column (the e-file).','Rook to e1: check. The king must step aside, then the rook takes the queen on e8.')],
  ['4. Discovered attack: a surprise from behind','Move one piece, and the one behind it attacks.',t('Discovered attack',B.discovered,'e4c5','Move the knight so the rook gives check and the knight attacks the queen.','The queen is on a6. From which square can the knight attack her?','Knight to c5: the rook on e1 gives check, and the knight attacks the queen. Black must answer the check, and White wins the queen.')],
  ['5. Back-rank mate: the king is stuck','The back rank is the row where the king starts. Three pawns in front of him can be a wall.',t('Back-rank mate',B.backRank,'d1d8','White to move. Find checkmate in one move.','Look at the top row.','Rook to d8: checkmate. The rook covers the whole top row, and the black pawns block the king.')],
  ['How should kids practice tactics?','One trick a week is enough. Solve two or three boards with the same trick, then look for it in a real game.'],
  ['What is the difference between tactics and strategy?','A tactic is a quick trick. A strategy is a longer plan, such as where to put your pieces.'],
  ['Where to practice',practice('Now find these tricks in a game.')],
 ],links:['chess-strategy-for-kids','chess-puzzles-for-kids','checkmate-in-one-puzzles']},
];
