// #518 (owner 13.12, pack3): page for teachers and kids chess clubs — a 20-minute lesson printed on one page.
// Draft appux 130 → appcopy → applaw → appseo. Lesson boards = first 4 white mate-in-1 from puzzles.mjs (checked with chess.js in generate-site).
export const lesson={
 en:{head:'CHEZZIES · 20-minute lesson',h:'Checkmate in one move',boards:'Board',together:'Look together',white:'White to move',print:'Print the lesson',ans:'Answers for the teacher (not printed)',foot:'Free chess game for kids: chezzies.app',
  steps:[['0–3 min · Show','Checkmate means the king is attacked and nothing can save it. Show board 1. Ask: Can the black king move? Can a piece block or capture?'],
   ['3–10 min · Solve in pairs','White moves. Solve boards 2, 3 and 4. Write or point to the checkmate move.'],
   ['10–17 min · Play','On a tablet or computer: open chezzies.app, tap START ADVENTURE, pick a hero, open Checkmate Fortress. No devices? Set up boards 2–4 on a chess set and make the checkmate move.'],
   ['17–20 min · Share','Each pair shows one checkmate to the group. At home: chezzies.app is free, with no sign-up to play.']]},
 es:{head:'CHEZZIES · Clase de 20 minutos',h:'Jaque mate en una jugada',boards:'Tablero',together:'Miramos juntos',white:'Juegan las blancas',print:'Imprimir la clase',ans:'Soluciones para el profesor (no se imprimen)',foot:'Juego de ajedrez gratis para niños: chezzies.app/es/',
  steps:[['0–3 min · Muestra','Jaque mate significa que el rey está atacado y nada puede salvarlo. Muestra el tablero 1 y pregunta: ¿Puede moverse el rey negro? ¿Alguna pieza puede tapar o capturar?'],
   ['3–10 min · En parejas','Juegan las blancas. Resuelvan los tableros 2, 3 y 4. Escriban o señalen la jugada de jaque mate.'],
   ['10–17 min · Juega','En una tableta o computadora: abran chezzies.app/es/, toquen EMPIEZA LA AVENTURA, elijan un héroe y entren en la Fortaleza del Jaque Mate. ¿Sin dispositivos? Coloquen los tableros 2–4 en un tablero de ajedrez y hagan la jugada de mate.'],
   ['17–20 min · Comparte','Cada pareja muestra un jaque mate al grupo. En casa: chezzies.app/es/ es gratis y se juega sin registro.']]}};
const S='CHEZZIES is free, has no ads, and kids play without an account. There is no chat with other players and no games against other people: kids play against the computer.';
export const teachersEn=[{slug:'for-teachers',title:'Free Chess Lesson Plan for Kids: 20 Minutes, 1 Page | CHEZZIES',h1:'A 20-minute chess lesson for your class or club',
 metaDesc:'Free chess lesson plan for teachers and kids chess clubs: 20 minutes, printed on one page, four checkmate-in-one boards with answers, then free play in the browser.',
 intro:'Print one page and teach checkmate in 20 minutes: a chess lesson for kids. Tablets are optional.',forWho:'For kids who know <a href="/how-do-chess-pieces-move/">how the pieces move</a>.',trust:'Free · No sign-up to play · No ads',eyebrow:'FOR TEACHERS AND CHESS CLUBS',
 sections:[['What do you need?','The lesson page above, printed or shown on a screen. Tablets or computers with a browser are optional. Without them, you need chess sets. '+S],
  ['What CHEZZIES does not have','There are no teacher accounts or class reports. Without an account, progress stays in the browser of each device, so ask kids to show their screen.']],
 links:['chess-worksheets-for-kids','chess-activities-for-kids','checkmate-in-one-puzzles']}];
export const teachersEs=[{slug:'para-profesores',en:'for-teachers',title:'Clase de ajedrez para niños: plan gratis de 20 minutos | CHEZZIES',h1:'Una clase de ajedrez de 20 minutos para tu grupo o club',
 metaDesc:'Plan de clase de ajedrez gratis para profesores y clubes infantiles: 20 minutos, una sola hoja para imprimir, cuatro mates en una jugada con soluciones y juego gratis en el navegador.',
 intro:'Imprime una hoja y enseña el jaque mate en 20 minutos: una clase de ajedrez para niños. Las tabletas son opcionales.',forWho:'Para niños que ya saben <a href="/es/como-se-mueven-las-piezas-de-ajedrez/">cómo se mueven las piezas</a>.',trust:'Gratis · Juega sin registro · Sin anuncios',eyebrow:'PARA PROFESORES Y CLUBES DE AJEDREZ',
 sections:[['¿Qué necesitas?','La hoja de la clase de arriba, impresa o en una pantalla. Las tabletas o computadoras con navegador son opcionales. Sin ellas, necesitas tableros y piezas de ajedrez. CHEZZIES es gratis, no tiene anuncios y se juega sin cuenta. No hay chat con otros jugadores ni partidas contra otras personas: juegan contra la computadora.'],
  ['Lo que CHEZZIES no tiene','No hay cuentas para profesores ni informes de la clase. Sin cuenta, el progreso se queda en el navegador de cada dispositivo: pide a los niños que muestren su pantalla.']],
 links:['ajedrez-online-para-ninos','padres']}];
