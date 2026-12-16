// Lote 6 (es), #574 /es/problema-de-ajedrez-del-dia/ — par de #570. Español neutro, tú. Hechos del juego: src/world/morning.ts.
import {dailyBoards} from './batch6-en.mjs';
const SOL={'Ra8#':'Respuesta: torre a a8. El rey negro queda encerrado por sus propios peones.','Qf8#':'Respuesta: reina (dama) a f8. El rey blanco cuida g7 y h7.','Rxd5':'Respuesta: la torre captura la reina en d5. Nadie la protege.'};
const Q=['Problema 1. Juegan las blancas: jaque mate en una jugada.','Problema 2. Juegan las blancas: jaque mate en una jugada.','Problema 3. Juegan las blancas: gana una pieza.'];
export const batch6Es=[
 {slug:'problema-de-ajedrez-del-dia',en:'daily-chess-puzzle-for-kids',title:'Problema de ajedrez del día para niños | CHEZZIES',h1:'Problema de ajedrez del día',
 metaDesc:'Un problema de ajedrez nuevo cada día para niños desde 3 años: gratis, en el navegador, con pegatinas y cofres. Mira cómo funciona y resuelve tres ahora.',
 intro:'Un problema de ajedrez nuevo cada día. Resuélvelo hoy y vuelve mañana.',puzzle:['checkmate',0],
 noFooter:true,
 sections:[
  ['¿Cómo funciona el problema del día en CHEZZIES?','Cada día hay un problema fácil nuevo, el mismo durante todo el día. Aparece solo al entrar al mapa del juego; también se abre con la fogata del mapa. Cada problema resuelto da una pegatina y una estrella de la semana. Con 3 estrellas en una semana se abre el cofre del héroe; con 7, el cofre dorado. Los días no tienen que ser seguidos. Dentro hay puntos para tus héroes y monedas.',{top:true}],
  ['¿Qué pasa si mi hijo no juega un día?','Nada malo. El juego le da la bienvenida al volver y no se pierde ninguna pegatina. Para los cofres solo cuentan los días de esta semana.'],
  ['¿Y si mi hijo se equivoca?','Puede intentarlo otra vez. No se pierde nada.'],
  ['¿Cómo resolver un problema de ajedrez?','Busca tres cosas, en este orden. 1) Jugadas que dan jaque. 2) Capturas de una pieza que nadie protege. 3) Amenazas: ¿qué puede hacer el rival después? Di la jugada en voz alta antes de hacerla.'],
  ['¿Dónde jugar?','Pulsa el botón Empieza la aventura, arriba o justo abajo: el juego se abre en el navegador, sin descargas. Juegas contra la computadora (ordenador). Es gratis, sin anuncios y no necesitas cuenta para jugar; la cuenta es opcional, para guardar el progreso. No hay chat con otros jugadores. Para niños desde 3 años; los más pequeños juegan con un adulto.'],
 ],
 boardsNote:'Tres problemas como el del día. Las blancas juegan desde abajo. Jaque mate (#): el rey está atacado y no puede escapar.',
 boards:dailyBoards.map(([fen,san],i)=>[fen,Q[i],SOL[san]]),
 tryTitle:'Tu turno: toca una pieza de este tablero para encontrar el jaque mate',
 links:['problemas-de-ajedrez-para-ninos','jaque-mate-en-una-jugada','mate-en-2-y-3-jugadas-ejercicios']},
];
