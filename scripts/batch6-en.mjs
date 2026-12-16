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
 intro:'A daily chess puzzle is one new puzzle each day. Solve it, then come back tomorrow.',puzzle:['checkmate',0],
 noFooter:true,
 sections:[
  ['How does the Chess.com daily puzzle work?','Everyone on Chess.com gets the same puzzle. It changes at midnight in your local time. You start with 5 hearts. A wrong move or a hint costs one heart. A full hint has two steps and costs two hearts. The puzzle still counts as solved with no hearts left.',{top:true,note:'Source: Chess.com Help, “How does the Daily Puzzle work?” (dated September 1, 2026). We checked it on December 16, 2026. Rules there can change.'}],
  ['How does the daily puzzle streak work on Chess.com?','Solve each puzzle within 48 hours of its release to keep the streak. Every success adds a flame to the puzzle calendar. Missed a day? Open the calendar and play the puzzle you missed.'],
  ['Is there a daily chess puzzle for kids?','Yes. In Chezzies, a kid gets one new easy puzzle every day, on the Hero’s morning screen. It stays the same all day. Solve it to get a sticker and a star for the week. Three and seven days in a week open a chest.',{table:['Daily puzzle: Chess.com and Chezzies',['','Chess.com','Chezzies'],[
   ['Who it’s for','Chess.com members','kids from age 3, the youngest with an adult'],
   ['New puzzle','every day at midnight, your local time','every day, one for the whole day'],
   ['Mistakes','a wrong move or a hint costs a heart','try again, nothing is lost'],
   ['Missed a day','keep the streak within 48 hours','“Welcome back!”, nothing is lost'],
   ['Reward','a flame on the calendar','a sticker, stars of the week, chests']]]}],
  ['What happens if my child misses a day?','Nothing bad. Chezzies says “Welcome back!” and keeps every sticker. Only the days of this week count toward the chests.'],
  ['How can a kid solve a chess puzzle?','Look for three things, in this order. 1) Moves that give check. 2) Captures of a piece nobody guards. 3) Threats: what can the other side do next? Say the move out loud before you play it.'],
  ['Where to practice','Press the Start adventure button, at the top of this page or just below: the game opens right in your browser, no download. You play against the computer. It’s free, with no ads, and no account is needed to play. Sign up only to save progress. There is no chat with other players.'],
 ],
 boardsNote:'Three puzzles like the daily one. White plays from the bottom. Checkmate (#) means the king is attacked and cannot escape.',
 boards:dailyBoards.map(([fen,,q,a])=>[fen,q,a]),
 tryTitle:'Your turn: tap a piece on this board to find the checkmate',
 keep:'Next: free guides on this site',keepNote:'Free CHEZZIES pages with more puzzles:',links:['chess-puzzles-for-kids','fastest-checkmates-for-kids','chess-mini-games-for-beginners']},
];
