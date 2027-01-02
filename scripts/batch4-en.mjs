// Batch 4 (en), hypothesis #269 /fastest-checkmates-for-kids/ — appux 3810, appcopy 3840, appseo 3842 (seo: wording applied).
// Final positions checked with chess.js: scripts/batch4-en.test.mjs (npm test).
export const fastLines=[
 ['fool','f3 e5 g4 Qh4#','rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3'],
 ['three','e4 f6 d4 g5 Qh5#','rnbqkbnr/ppppp2p/5p2/6pQ/3PP3/8/PPP2PPP/RNB1KBNR b KQkq - 1 3'],
 ['scholar','e4 e5 Bc4 Nc6 Qh5 Nf6 Qxf7#','r1bqkb1r/pppp1Qpp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 4'],
];
export const batch4En=[
 {slug:'fastest-checkmates-for-kids',title:'Can You Checkmate in 2 or 3 Moves? Fool’s Mate & Scholar’s Mate for Kids',h1:'Checkmate in 2 or 3 Moves: Fastest Checkmates for Kids',
 meta:'By the CHEZZIES team · Updated December 2026',metaDesc:'Yes, you can checkmate in 2 moves (Fool’s mate) or 3 moves. Learn both, plus Scholar’s mate in 4. Easy steps for kids, then play free.',
 intro:'Yes, checkmate in 2 moves is possible: Fool’s mate.',puzzle:['checkmate',2],
 sections:[
  ['The fastest checkmates at a glance','This page is for kids who already know how the pieces move; younger kids can follow the boards with an adult. Checkmate means the king is attacked and has no way to escape: the game is over. A 3-move mate exists too, and Scholar’s mate takes 4 moves. Fool’s mate is the fastest checkmate there is. It’s an old chess name, and even strong players learn it so they never fall for it. Scholar’s mate is the classic trap that beginners learn first. Learn all three, then play free.',{table:['Fastest checkmates',['Name','Moves','Winner','Moves played'],[
   ['Fool’s mate','2','Black','1. f3 e5 2. g4 Qh4#'],
   ['Mate in 3 moves','3','White','1. e4 f6 2. d4 g5 3. Qh5#'],
   ['Scholar’s mate','4','White','1. e4 e5 2. Bc4 Nc6 3. Qh5 Nf6 4. Qxf7#']]]},{note:'1 move = 1 turn for White and 1 for Black. These mates only work when the other side makes mistakes.'}],
  ['How to stop these checkmates','Guard the pawns on f2 and f7 (next to the kings): at the start, only the king protects them. Don’t rush the f- and g-pawns: moving them early can open the way to your king. Look before you move: can your opponent’s queen reach your king next turn? If yes, block it or guard the square.'],
  ['What is the fastest checkmate in chess?','Fool’s mate. Black wins on move 2, after White plays two weak pawn moves (f3 and g4) that open the way to the white king.'],
  ['Can you checkmate in 2 moves?','Yes. Black needs White to play f3 and g4. Then Black plays e5 and Qh4: checkmate.'],
  ['Can you checkmate in 3 moves?','Yes. White plays e4 and d4, then Qh5. It works only if Black plays f6 and g5.'],
  ['Is there a 1-move checkmate from the start?','No. From the starting position, the fastest is Fool’s mate in 2 moves. In the middle of a game, one move can finish it: that is a “checkmate in one” puzzle, like the one on this page.'],
  ['What is Scholar’s mate for kids?','A 4-move trap. White’s queen and bishop aim at the f7 pawn. If Black doesn’t defend it, the queen takes f7: checkmate.'],
  ['Can kids play chess on Chezzies?','Yes. CHEZZIES is a free chess adventure game for kids from age 3 (the youngest play with an adult), with no ads. You play against the computer, with no chat with other players. In the Arena, the game’s play mode, kids can play the easiest computer opponents and try these checkmates themselves. No account needed to play; sign up only to save progress. Press Start adventure: the game opens right in your browser, no download.'],
 ],
 boardsNote:'Three boards, each at the moment of checkmate. White plays from the bottom, Black from the top. How to read the moves: K king, Q queen, R rook, B bishop, N knight, no letter for a pawn; the square comes next (f3, h4); x means captures, # checkmate.',
 boards:[
  [fastLines[0][2],'Fool’s mate: checkmate in 2 moves','White plays two weak pawn moves, f3 and g4. Black plays e5, then the queen jumps to h4: checkmate!'],
  [fastLines[1][2],'Checkmate in 3 moves','White plays e4 and d4. Black plays two weak pawn moves, f6 and g5. White’s queen goes to h5: checkmate!'],
  [fastLines[2][2],'Scholar’s mate for kids: 4 moves','White’s queen and bishop aim at f7. The queen takes it: checkmate!'],
 ],
 keep:'Next: more checkmates and first plans',keepNote:'Free pages to keep learning after the fastest mates:',links:['checkmate-in-one-puzzles','chess-strategy-for-kids','chess-openings-for-kids']},
];
