// Batch 1 of new pages (director appdir 08.12.2026, plan appseo #3197, hypotheses #337, #348–361).
// Each page: its own puzzle from the game (puzzle:[theme, index]) + "Keep playing" button. Only game facts.
const W='CHEZZIES is a free chess adventure game for kids from age 3 (the youngest play with an adult). It runs in a browser on a computer, tablet or phone, with no download and no ads.';
export const batch1En=[
{slug:'chess-books-for-kids',title:'Chess Books for Kids: How to Choose by Age | CHEZZIES',h1:'Chess Books for Kids',
 intro:'A good chess book for kids has big diagrams, one idea per page and puzzles with answers.',puzzle:['pin',2],trust:'Our chess game: ages 3+ · Free · No sign-up to play · No ads',tryTitle:'Try it now: a puzzle from the CHEZZIES game',
 sections:[
 ['How do you choose a chess book for a child?','Match the book to the child’s age and what they already know.',{table:['What to look for by age',['Age','Look for'],[['3–5','Picture books where the pieces are characters; little text.'],['5–7','One piece per chapter, large diagrams, games to play with an adult.'],['7–9','All the rules, first checkmates and tactics with solved puzzles.'],['9–12','Puzzle books by theme: checkmates, forks, pins, simple endgames.']]]}],
 ['Which classic chess books do families use?','Well-known titles include “Bobby Fischer Teaches Chess” and “Chess for Children”. We have not reviewed the books in this table; ages come from shop and publisher pages and can differ, so check the cover.',{table:['',['Book','Author','Age on the listing','What it teaches'],[['My First Chess Book','Clever Publishing','2–4','names of the pieces; a board book'],['Baby Plays Chess','Little Bee Books','2–5','how pieces move: kids trace the moves with a finger'],['Chess for Children','Murray Chandler and Helen Milligan','from 5 or from 9, listings differ','a first chess book for kids'],['Chess for Kids','Michael Basman','8–12','how to play chess, with pictures'],['How to Beat Your Dad at Chess','Murray Chandler','from about 8','50 checkmate patterns'],['Chess Tactics for Kids','Murray Chandler','from 7','50 chess tactics'],['Bobby Fischer Teaches Chess','Bobby Fischer, Stuart Margulies, Donn Mosenfelder','not stated','checkmate, step by step, no chess notation']]]}],
 ['Chess books for 5–7 year olds','At this age you read together.',{ul:['<b>Look for:</b> big diagrams, one piece per chapter, little text.','<b>Start with:</b> how the pieces move, then checkmate in one.','<b>From the table above:</b> “Chess for Children,” read with an adult. Some listings say 9+, so check the cover.']}],
 ['Chess books for 8–12 year olds','Many kids can now read a chess book on their own.',{ul:['<b>Look for:</b> full rules, puzzles with answers, themes such as forks and pins.','<b>Start with:</b> “Chess for Kids,” if the rules are still new.','<b>Next:</b> “How to Beat Your Dad at Chess” for checkmates, “Chess Tactics for Kids” for tactics.']}],
 ['What makes a good chess puzzle book?','Clear diagrams, one question per diagram, answers at the back, and puzzles that get harder slowly.'],
 ['Book or screen?','They work together. A book lets a child think without hurry; a game checks every move at once. Many kids read a chapter and then try it on a board.'],
 ['Where can kids practice what they read?',W+' It has {count} chess puzzles for kids with hints and answers.',{note:'By theme: <a href="/chess-puzzles-for-kids/">chess puzzles for kids</a>.'}]
 ],links:['chess-puzzles-for-kids','how-to-teach-a-child-chess','chess-story-game-for-kids']},

{slug:'chess-rules-for-kids',title:'Chess Rules for Kids: 10 Simple Rules | CHEZZIES',h1:'Chess Rules for Kids',
 intro:'All the chess rules a child needs fit in ten short sentences: board, turns, moves, check, checkmate and draws.',puzzle:['checkmate',5],
 sections:[
 ['What are the basic rules of chess?','These are the rules a child needs for a first game.',{table:['Chess rules in 10 sentences',['#','Rule'],[['1','The board has 8 × 8 squares, with a light square in the bottom-right corner.'],['2','Each player has 16 pieces: king, queen, 2 rooks, 2 bishops, 2 knights and 8 pawns.'],['3','White moves first, then players take turns, one move each.'],['4','Each piece has its own move; only the knight jumps.'],['5','You capture by moving onto a square with an enemy piece.'],['6','A pawn that reaches the last row becomes another piece, usually a queen.'],['7','Check: the king is attacked and must get out of check on the next move.'],['8','You may never make a move that leaves your own king in check.'],['9','Checkmate: the king is in check and cannot escape. The game ends.'],['10','Draw: for example, when a player has no legal move and the king is not in check (stalemate).']]]}],
 ['How do the pieces move?','Rook in straight lines, bishop diagonally, queen both ways, knight in an L, king one square, pawn forward.',{note:'Each piece with a picture: <a href="/how-do-chess-pieces-move/">how do chess pieces move</a>.'}],
 ['What are the special rules?','Castling (king and rook move together), en passant (a special pawn capture) and promotion. Young kids can learn them once they play full games.'],
 ['How do you win a game of chess?','By checkmate, or when the other player resigns. If nobody can win, the game is a draw.'],
 ['How do you explain the rules to a young child?','One rule a day, with a game. The pawn game (only pawns, first to the other side wins) teaches how pawns move and capture.',{note:'A first game, step by step: <a href="/how-to-play-chess-for-kids/">how to play chess for kids</a>.'}],
 ['Where can a child practice the rules?',W+' The board only accepts legal moves, so kids learn the rules by playing.']
 ],links:['how-to-play-chess-for-kids','how-do-chess-pieces-move','how-to-set-up-a-chessboard']},

{slug:'chess-for-7-8-year-olds',title:'Chess for 7 and 8 Year Olds: A Simple Plan | CHEZZIES',h1:'Chess for 7 and 8 Year Olds',
 intro:'At 7 or 8, most kids learn every piece in a few weeks and start playing full games.',puzzle:['fork',3],
 sections:[
 ['What can a 7 or 8 year old learn in chess?','All the moves, check and checkmate, castling, and first tactics such as the fork (one piece attacks two).'],
 ['A four-week plan','',{table:['Chess at 7–8',['Week','Learn','Practice'],[['1','All pieces and captures','Pawn game, knight vs pawns'],['2','Check and checkmate','Checkmate in one puzzles'],['3','Castling and full games','A slow game, talking through moves'],['4','Forks','3–4 fork puzzles a day']]]}],
 ['How long should a session be?','15 to 20 minutes, two or three times a week, works for most kids this age.'],
 ['What if they lose a lot?','Play opponents at their level. Against the computer, start with the easiest opponents.'],
 ['Is 8 too late to start chess?','No. Kids who start at 8 often learn the rules in a few sessions.',{note:'Age by age: <a href="/what-age-to-start-chess/">what age to start chess</a>.'}],
 ['Where can a 7 or 8 year old play?',W+' The Arena has full games against computer opponents.']
 ],links:['what-age-to-start-chess','chess-for-5-year-olds','chess-puzzles-for-kids']},

{slug:'benefits-of-chess-for-students',title:'Benefits of Chess for Students: What It Practices | CHEZZIES',h1:'Benefits of Chess for Students',
 intro:'Chess gives students practice in focus, planning and handling a loss, in short, game-sized lessons.',puzzle:['double-attack',2],
 sections:[
 ['What can students practice with chess?','',{table:['What chess practices',['Skill','In the game'],[['Focus','Looking at the whole board before moving'],['Planning','Thinking one or two moves ahead'],['Patience','Waiting for your turn, checking a move'],['Handling a loss','Shaking hands, finding what to try next time'],['Following rules','Only legal moves count']]]}],
 ['Does chess make students smarter?','Chess is practice, not a promise. It gives students many small chances to focus and plan; results depend on the child and how often they play.'],
 ['How can teachers use chess in class?','Short 10-minute activities in pairs, one new idea per session, and a puzzle to finish. Mini tournaments work well near the end of a term.',{note:'Ideas: <a href="/chess-activities-for-kids/">chess activities for kids</a> and <a href="/chess-worksheets-for-kids/">chess worksheets</a>.'}],
 ['What age is best to start chess at school?','Many schools start at 6 or 7, when kids can follow rules and take turns.'],
 ['Where can students practice?',W]
 ],links:['benefits-of-chess-for-kids','chess-activities-for-kids','chess-worksheets-for-kids']},

{slug:'is-online-chess-good-for-kids',title:'Is Online Chess Good for Kids? A Parent Checklist | CHEZZIES',h1:'Is Online Chess Good for Kids?',
 intro:'Online chess can be good for kids when there are no ads, no chat with other players and sessions are short.',puzzle:['defense',2],
 sections:[
 ['What makes online chess good for kids?','Short challenges with one idea, a board that only allows legal moves, hints, and computer opponents at the right level.'],
 ['What should parents check?','',{table:['Online chess checklist for parents',['Question','Why it matters'],[['Are there ads?','Ads distract and lead away from the game'],['Is there chat with strangers?','For young kids, no chat is simpler'],['Are there purchases?','No surprises on the bill'],['What data does it ask for?','The less data about the child, the better'],['Does it teach?','Beginners need hints and short tasks']]]}],
 ['How much screen time for chess?','10 to 20 minutes per session, depending on age, is usually enough.'],
 ['Online or a real board?','Both. A real board is great with a parent; online, the game checks every move and offers new puzzles.'],
 ['How does CHEZZIES fit the checklist?','It is free, has no ads and no chat with other players, runs in a browser with no download, and Arena opponents are computer players.',{note:'More for parents: <a href="/parents/">parents page</a>.'}]
 ],links:['online-chess-for-kids','parents','chess-games-for-kids']},

{slug:'is-chesskid-free-and-safe',title:'Is ChessKid Free? What Parents Should Check | CHEZZIES',h1:'Is ChessKid Free? What Parents Should Check',
 intro:'ChessKid has a free account and a paid membership; check its current plans and settings on its own site.',puzzle:['checkmate',6],
 sections:[
 ['Is ChessKid free?','ChessKid offers free play and a paid membership with more lessons and features. Plans and prices change, so check the current list on ChessKid’s own website before you sign up.'],
 ['What should parents check in any kids chess account?','Safety depends on settings, so check them yourself: who can send messages to your child, whether chat can be turned off, who creates the account (a parent or the child), and what the privacy policy says about children’s data. Look in the parent settings and the privacy page of any chess site.'],
 ['How can parents check if a chess site is right for their child?','Use the same questions for any chess site or app.',{table:['Questions for any kids chess site',['Question','Where to look'],[['Is it free, or are there paid plans?','Pricing page'],['Does it show ads?','Play a few minutes and look'],['Can children chat or message others?','Settings and help pages'],['What data does it collect about kids?','Privacy policy'],['Can parents see or control the account?','Parent settings']]]}],
 ['Is there a free alternative without an account?','There are several. CHEZZIES is free, has no ads and no chat with other players, and runs in a browser with no download. No account needed to play; sign up only to save progress. Its opponents are computer players.',{note:'More for families: <a href="/parents/">parents page</a>.'}],
 ['Which is better for a young child?','It depends on the child. Some families want live games with other kids; others prefer computer opponents and short puzzles. Try a few sessions and watch what your child enjoys.'],
 ['Where can my child try chess puzzles now?','On this page: solve the puzzle below, or open the game.',{note:'All themes: <a href="/chess-puzzles-for-kids/">chess puzzles for kids</a>. ChessKid is a trademark of its owner. CHEZZIES is not affiliated with ChessKid or Chess.com. Information about ChessKid here is general; check its site for current terms.'}]
 ],links:['is-online-chess-good-for-kids','online-chess-for-kids','parents']},

{slug:'chess-puzzles-for-beginners',title:'Chess Puzzles for Beginners: Start Here | CHEZZIES',h1:'Chess Puzzles for Beginners',
 intro:'Start with checkmate in one, then forks and pins: one idea per puzzle, with a hint and an answer.',puzzle:['fork',4],
 sections:[
 ['Which chess puzzles should beginners start with?','',{table:['Beginner puzzle path',['Step','Puzzle type','Move on when'],[['1','Free capture: take an undefended piece','You spot it quickly'],['2','Checkmate in one move','4 of 5 solved'],['3','Fork: one piece attacks two','4 of 5 solved'],['4','Pin: a piece cannot move without exposing a bigger one','4 of 5 solved'],['5','Defense: save the king or a piece','4 of 5 solved']]]}],
 ['How do you solve a chess puzzle?','Look at every check, every capture and every attack, in that order. Say your move before you play it.'],
 ['How many puzzles a day?','Three or four careful puzzles are better than twenty fast guesses.'],
 ['What is a fork?','A move where one piece attacks two enemy pieces at once. Knights are famous for forks because they jump.'],
 ['Where are more beginner puzzles?','CHEZZIES has {count} chess puzzles for kids and beginners, each with a hint and an answer.',{note:'All themes: <a href="/chess-puzzles-for-kids/">chess puzzles for kids</a>. Only checkmates: <a href="/checkmate-in-one-puzzles/">checkmate in one</a>.'}]
 ],links:['chess-puzzles-for-kids','checkmate-in-one-puzzles','chess-worksheets-for-kids']},

{slug:'play-chess-against-computer-for-kids',title:'Play Chess Against the Computer for Kids | CHEZZIES',h1:'Play Chess Against the Computer for Kids',
 intro:'Playing the computer lets a child practice any time, with no waiting and no chat with strangers.',puzzle:['defense',3],
 sections:[
 ['Why play chess against the computer?','The computer is always ready, never gets impatient, and the board only allows legal moves. It is a calm way to practice full games.'],
 ['How do you choose the right computer opponent?','Start with the easiest one. Move up when your child wins about half the games.'],
 ['What should a child do after a game?','Look back at one good move and one mistake. One lesson per game is enough.'],
 ['Computer or a real person?','Both help. A parent or friend can explain; the computer gives quick practice between those games.'],
 ['Where can kids play the computer for free?',W+' The Arena has full games against computer opponents; fortresses have short challenges.',{note:'More: <a href="/online-chess-for-kids/">online chess for kids</a>.'}]
 ],links:['online-chess-for-kids','chess-games-for-kids','is-online-chess-good-for-kids']},

{slug:'how-to-learn-chess-step-by-step',title:'How to Learn Chess Step by Step: 7 Steps | CHEZZIES',h1:'How to Learn Chess Step by Step',metaDesc:'Learn chess step by step in 7 easy steps: the board, how pieces move, captures, check, checkmate, special moves and your first full game. Free, with a try-it-now puzzle.',
 intro:'Learn chess in seven steps: board, pieces, captures, check, checkmate, special moves, then full games.',puzzle:['checkmate',7],
 sections:[
 ['What are the steps to learn chess?','',{table:['7 steps to learn chess',['Step','Learn','Try'],[['1','The board and setup','Set up the pieces without help'],['2','How each piece moves','One piece per session'],['3','Captures','Pawn game, knight vs pawns'],['4','Check','Three ways out: move, capture, block'],['5','Checkmate','Checkmate in one puzzles'],['6','Castling, en passant, promotion','Use each once in a game'],['7','Full games','A slow game, then look back']]]}],
 ['Step 1: the board and setup','The board has 64 squares in 8 rows and 8 columns. Turn the board so a light square is in the bottom-right corner. Rooks go in the corners, then knights, then bishops. The queen stands on her own colour: the white queen on a light square, the black queen on a dark one. The king takes the last square in the row, and the pawns fill the row in front. <b>Ready for the next step when:</b> your child can set up all 32 pieces without looking at a picture.',{note:'Picture guide: <a href="/how-to-set-up-a-chessboard/">how to set up a chessboard</a>.'}],
 ['Step 2: how each piece moves','Learn one piece per session. Start with the rook (straight lines) and the bishop (diagonals). The queen moves like both. The king moves one square in any direction. The knight jumps in an L shape. It is the only piece that can jump over others. The pawn moves forward, but captures one square diagonally. <b>Ready for the next step when:</b> your child can show every square a piece can reach from the middle of the board.',{note:'All six pieces: <a href="/how-do-chess-pieces-move/">how do chess pieces move</a>.'}],
 ['Step 3: captures','A piece captures by moving onto a square with an enemy piece and taking it off the board. Every piece captures the way it moves, except the pawn. Play a pawn game: only kings and pawns, and the first pawn to reach the last row wins. Then try a knight against three pawns. <b>Ready for the next step when:</b> your child sees a free piece and takes it. They also stop leaving their own pieces where they can be taken.'],
 ['Step 4: check','Check means the king is attacked. The player in check must get out of it on the very next move. There are three ways out: move the king, capture the attacking piece, or put a piece in between. You may never make a move that leaves your own king in check. <b>Ready for the next step when:</b> your child can name all three ways out of check in a position you set up.'],
 ['Step 5: checkmate','Checkmate is check with no way out, and it ends the game. Start with checkmate in one puzzles: one move wins. Look at every check first, then count where the king can run. Short daily puzzles often work better than one long session. <b>Ready for the next step when:</b> your child solves most checkmate in one puzzles without a hint.',{note:'Practice: <a href="/checkmate-in-one-puzzles/">checkmate in one puzzles</a>.'}],
 ['Step 6: castling, en passant and promotion','Castling moves the king two squares toward a rook. The rook then jumps to the other side of the king. You can castle only if: neither piece has moved; the squares between them are empty; the king is not in check; and the king does not pass through or land on an attacked square. A pawn that reaches the last row becomes a queen, rook, bishop or knight. En passant is a special pawn capture. If an enemy pawn moves two squares and lands right beside your pawn, you may capture it as if it had moved only one square, but only on your very next move. <b>Ready for the next step when:</b> your child has used each rule once in a real game.'],
 ['Step 7: play full games','Now play whole games, slowly, with no clock. After the game, look back at one moment: where a piece was lost or where a checkmate was missed. One lesson per game is enough. Play against the computer or a family member, and mix in a few puzzles a day. <b>Ready for the next step when:</b> your child finishes games on their own and starts to spot simple tricks, like one piece attacking two pieces at once (a fork).',{note:'Next: <a href="/chess-puzzles-for-beginners/">chess puzzles for beginners</a>.'}],
 ['How long does it take to learn chess?','The rules take a few weeks of short sessions for most kids, and a few sessions for most adults.'],
 ['What should you learn after the rules?','Tactics: forks, pins and double attacks. Then simple opening principles.',{note:'Next: <a href="/chess-puzzles-for-beginners/">chess puzzles for beginners</a>.'}],
 ['Can a child learn chess alone?','With a game that checks every move, yes for the basics. An adult helps most at the start.',{note:'For parents: <a href="/how-to-teach-a-child-chess/">how to teach a child chess</a>.'}],
 ['Where can you practice each step?',W]
 ],links:['how-to-set-up-a-chessboard','how-do-chess-pieces-move','chess-puzzles-for-beginners']},

{slug:'chess-clubs-for-kids',title:'Chess Clubs for Kids: How to Find and Choose One | CHEZZIES',h1:'Chess Clubs for Kids',
 intro:'A good kids chess club plays every session, groups kids by level and keeps games friendly.',puzzle:['pin',3],
 sections:[
 ['How do you find a chess club for kids?','Ask at school and the local library, check community centers, and look at your national chess federation’s club list (in the US, US Chess lists affiliated clubs).'],
 ['What should a good club offer?','',{table:['Choosing a kids chess club',['Look for','Why'],[['Groups by level','Beginners need beginner opponents'],['Play in every session','Kids learn by playing'],['A short lesson','One idea at a time'],['Friendly games and handshakes','Losing is easier in a kind room'],['A trial session','See if your child enjoys it']]]}],
 ['What age can kids join a chess club?','Many clubs take kids from 6 or 7, once they know how the pieces move.'],
 ['What should kids know before joining?','How the pieces move, check and checkmate. A few weeks at home is enough.',{note:'Start here: <a href="/chess-rules-for-kids/">chess rules for kids</a>.'}],
 ['How can kids practice between club meetings?',W+' It has {count} puzzles with hints and answers.']
 ],links:['chess-rules-for-kids','how-to-teach-a-child-chess','chess-activities-for-kids']},

{slug:'famous-chess-players-who-started-young',title:'Famous Chess Players Who Started Young | CHEZZIES',h1:'Famous Chess Players Who Started Young',
 intro:'Many chess champions learned the game as small children, some at four or five years old.',puzzle:['double-attack',3],
 sections:[
 ['Which famous chess players started young?','',{table:['Champions who started young',['Player','Started','Known for'],[['José Raúl Capablanca','About 4, by watching his father play','World Champion 1921–1927'],['Bobby Fischer','6','Grandmaster at 15; World Champion 1972'],['Judit Polgár','About 5','Grandmaster at 15 (1991), the highest-rated woman in chess history'],['Magnus Carlsen','About 5','Grandmaster at 13; World Champion 2013–2023'],['Gukesh Dommaraju','7','World Champion in 2024 at 18']]]}],
 ['Does starting young matter?','Starting early gives more time to play, but many strong players started later. What helps most is enjoying the game and playing often.'],
 ['How did these players learn?','Mostly by playing a lot: with family, at clubs and by solving puzzles.'],
 ['What age is good to start?','Many kids learn the basics between 4 and 6.',{note:'Age by age: <a href="/what-age-to-start-chess/">what age to start chess</a>.'}],
 ['Where can a child start today?',W]
 ],links:['what-age-to-start-chess','benefits-of-chess-for-kids','chess-books-for-kids']},

{slug:'chess-openings-for-kids',title:'Chess Openings for Kids: 3 Rules and 2 Easy Openings | CHEZZIES',h1:'Chess Openings for Kids',
 intro:'Kids do not need to memorize openings: three rules for the first moves work in almost every game.',puzzle:['defense',4],
 sections:[
 ['What are the opening rules for kids?','',{table:['3 opening rules',['Rule','What it means'],[['Take the center','Move a center pawn (e4 or d4) first'],['Bring out knights and bishops','Before moving the queen'],['Castle early','Keep the king behind pawns']]]}],
 ['Which openings are good for beginners?','The Italian Game (1. e4 e5 2. Nf3 Nc6 3. Bc4) follows all three rules. The London System (1. d4, then Bf4, e3, Nf3) is a calm setup for White.'],
 ['Why not bring the queen out early?','The queen gets chased by smaller pieces, and you lose time. A fast queen attack like the Scholar’s Mate only works against players who do not know it.'],
 ['When should kids learn openings?','After they play full games and know checkmate. Before that, tactics matter more.',{note:'Start with: <a href="/chess-puzzles-for-beginners/">chess puzzles for beginners</a>.'}],
 ['Where can kids practice the first moves?',W+' The Arena has full games against computer opponents.']
 ],links:['how-to-learn-chess-step-by-step','chess-rules-for-kids','how-to-play-chess-for-kids']},
{slug:'chess-for-4-year-olds',title:'Chess for 4 Year Olds: How to Teach a 4 Year Old | CHEZZIES',h1:'Chess for 4 Year Olds',
 intro:'Yes, a 4 year old can learn chess: 5 to 10 minutes, a few times a week, one piece at a time.',puzzle:['checkmate',4],
 sections:[
 ['Can a 4 year old learn chess?','Yes, if it feels like play. At 4, most kids can learn the names of the pieces and how one or two pieces move. Full games can wait.'],
 ['How do I teach my 4 year old to play chess?','Go one small step at a time.',{ol:['Learn the names: king, queen, rook, bishop, knight and pawn.','Set up the board so the light square is in the bottom-right corner.','Play the pawn race: one pawn each, on different files; first to the other side wins.','Add one piece a week: rook, king, bishop, queen, and the knight last.','Stop while your child still wants to play.']}],
 ['3 chess games without a board','Good for a car ride or a rainy afternoon.',{ul:['Mystery bag: put the pieces in a bag. Your child pulls one out without looking and says its name.','Rook walk: on a tiled floor, your child walks only in straight lines, like a rook.','King steps: the king takes one step at a time, in any direction, to reach a corner you call “home”.']}],
 ['How long should a 4 year old play chess?','About 5 to 10 minutes, a few times a week. Short sessions keep it fun; repeat the game your child likes best.'],
 ['What if my child is younger, or ready for more?','Younger kids can start with the mystery bag and the board. When your child knows all six pieces, move on to the next step.',{note:'Younger: <a href="/teach-chess-to-toddlers/">teach chess to toddlers</a>. Next step: <a href="/chess-for-5-year-olds/">chess for 5 year olds</a>.'}],
 ['Where can a 4 year old play chess?',W+' No account needed to play; sign up only to save progress. No chat with other players.']
 ],links:['teach-chess-to-toddlers','chess-for-5-year-olds','how-do-chess-pieces-move']},
];
