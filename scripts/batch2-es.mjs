// Lote 2 de páginas nuevas (hipótesis #255…). Mismas reglas que el lote 1:
// español neutro, tú, reina (dama); sin «seguro/segura»; solo hechos del juego.
// #255: posiciones de mate en 2 y 3 comprobadas con chess.js (única primera jugada, todas las respuestas) —
// test: scripts/batch2-mates.test.mjs (npm test).
import {ES_WHERE_PLAY as W} from './guides-es.mjs';
export const mate23=[
 // [fen, jugadas, primera jugada (SAN inglés), solución en español]
 ['7k/4Q3/8/4K3/8/8/8/8 w - - 0 1',2,'Kf6','1. Rf6 Rg8 2. Dg7#. El rey blanco se acerca para proteger a la reina (dama); el rey negro solo puede ir a g8.'],
 ['6k1/8/8/8/8/8/2R4R/4K3 w - - 0 1',2,'Rc7','1. Tc7 Rf8 2. Th8#. La primera torre cierra la fila 7 y la segunda da mate en la fila 8: es el mate de la escalera.'],
 ['7k/8/1p6/p1p2K2/8/8/3R4/8 w - - 0 1',2,'Kg6','1. Rg6. Juegue lo que juegue el rival (un peón o Rg8), 2. Td8#. El rey blanco quita las casillas g7 y h7, y la torre da mate en la fila 8.'],
 ['k7/8/8/3K2R1/8/8/8/8 w - - 0 1',3,'Kc6','1. Rc6. Si 1... Rb8, 2. Ta5 Rc8 3. Ta8#. Si 1... Ra7, 2. Tg8 Ra6 3. Ta8#. Primero el rey, después la torre.']
];
const NAMES=['rey y reina (dama) contra el rey','dos torres contra el rey','rey y torre contra peones','rey y torre contra el rey'];
const B=mate23.map(([fen,n],i)=>[fen,`Ejercicio ${i+1}: ${NAMES[i]}`,`Juegan las blancas: jaque mate en ${n} jugadas. Soluciones más abajo.`]);
export const batch2Es=[
{slug:'mate-en-2-y-3-jugadas-ejercicios',en:null,title:'Mate en 2 y 3 jugadas: ejercicios para niños | CHEZZIES',h1:'Mate en 2 y 3 jugadas: ejercicios para niños',
 intro:'Cuatro ejercicios de jaque mate en 2 y 3 jugadas para niños, con soluciones; puedes jugar gratis y sin cuenta.',puzzle:['checkmate',6],
 boards:B,boardsNote:'Así se escriben las jugadas: T = torre, D = dama, R = rey, # = jaque mate.',tryTitle:'Pruébalo ahora: un jaque mate en 1 para calentar',keep:'Jugar más retos gratis',
 sections:[
 ['¿Qué es un jaque mate en 2 jugadas?','Es un problema de ajedrez: juegan las blancas y dan jaque mate en su segunda jugada, responda lo que responda el rival. La primera jugada no tiene que ser jaque. Muchas veces encierra al rey o acerca otra pieza.'],
 ['¿Cómo resolver un problema de mate en 2?','Sigue siempre el mismo orden.',{ol:['Cuenta las casillas adonde puede ir el rey contrario.','Busca una jugada que le quite esas casillas sin darle ninguna nueva.','Prueba cada respuesta del rival y busca el mate.','Si una respuesta se escapa, vuelve al paso 2 con otra jugada.']}],
 ['¿Y el mate en 3 jugadas?','Es la misma idea con un paso más: dos jugadas para preparar y la tercera da mate. En los finales con rey y torre, primero se acerca el rey y después la torre empuja al rey contrario al borde.'],
 ['¿Cuándo empezar con mates en 2 y 3 jugadas?','Cuando el niño ya resuelve mates en una jugada sin ayuda. Empieza con pocas piezas, como en los ejercicios de esta página, y uno o dos problemas por día.',{note:'Antes: <a href="/es/jaque-mate-en-una-jugada/">jaque mate en una jugada</a>.'}],
 ['Errores típicos','',{ul:['Dar jaque en la primera jugada solo porque se puede: a veces el rey escapa.','Olvidar una respuesta del rival, sobre todo las jugadas de peón.','Dejar al rey contrario sin jugadas y sin jaque: eso es rey ahogado, y la partida termina en tablas.']}],
 ['Una actividad con estos ejercicios','Pon una posición en un tablero de verdad. Tu hijo o tu hija prueba su primera jugada y tú respondes con la mejor defensa. Si encuentra el mate, en el siguiente ejercicio te toca a ti.'],
 ['Soluciones','',{table:['Soluciones de los ejercicios',['Ejercicio','Solución'],mate23.map(([,n,,s],i)=>[`${i+1}. Mate en ${n}`,s])]}],
 ['¿Dónde hay más ejercicios de jaque mate?','En CHEZZIES hay {count} problemas de ajedrez para niños con pista y respuesta, también de jaque mate en una jugada.',{note:'Todos los temas: <a href="/es/problemas-de-ajedrez-para-ninos/">problemas de ajedrez para niños</a>. Otro mate rápido: <a href="/es/jaque-mate-pastor/">el mate del pastor</a>.'}]
 ],links:['jaque-mate-en-una-jugada','jaque-mate-pastor','ejercicios-de-ajedrez-para-ninos']},
{slug:'ejercicios-de-ajedrez-para-ninos-de-4-anos',en:null,title:'Ejercicios de ajedrez para niños de 4 años: 8 juegos cortos | CHEZZIES',h1:'Ejercicios de ajedrez para niños de 4 años',
 intro:'Sí: un niño de 4 años puede hacer ejercicios de ajedrez jugando: 8 juegos cortos, una pieza cada vez.',puzzle:['checkmate',0],keep:'Seguir jugando en CHEZZIES',
 sections:[
 ['¿Puede aprender ajedrez un niño de 4 años?','Sí, si aprende jugando. A esta edad funcionan los juegos cortos con una sola pieza y una sola regla. Las partidas completas pueden esperar.'],
 ['Los 8 ejercicios de un vistazo','Hazlos en este orden, uno o dos por sesión, en un tablero de verdad.',{table:['Ejercicios de ajedrez para 4 años',['Ejercicio','Qué aprende','Tiempo'],[['1. ¿Quién es quién?','Nombres de las piezas','5 min'],['2. Arma el tablero','El tablero y las casillas','5 min'],['3. La carrera de peones','Cómo avanza el peón','10 min'],['4. La torre recoge frutas','La torre en línea recta','10 min'],['5. El rey va a casa','El rey, de una en una','5 min'],['6. El alfil y su color','El alfil en diagonal','10 min'],['7. La reina come peones','La reina (dama) suma torre y alfil','10 min'],['8. El salto del caballo','El caballo salta en L','10 min']]]}],
 ['1. ¿Quién es quién?','Necesitas: las piezas en una bolsa. Cómo se juega: tu hijo o hija saca una pieza sin mirar, la toca y dice su nombre. Si acierta, se la queda. Empieza con 2 o 3 piezas y suma otra en cada partida. Aprende: el rey, la reina (dama), la torre, el alfil, el caballo y el peón.'],
 ['2. Arma el tablero','Necesitas: un tablero. Cómo se juega: gira el tablero hasta que la casilla clara quede abajo a la derecha. Luego pon los 8 peones blancos en la segunda fila, frente a ti. Aprende: cómo se coloca el tablero y qué es una fila.'],
 ['3. La carrera de peones','Necesitas: 1 peón blanco y 1 negro, en columnas distintas. Cómo se juega: por turnos, cada uno avanza su peón una casilla. Gana quien lleva su peón primero al otro lado del tablero. Cuando ya lo domina, juega con más peones y añade la captura en diagonal. Aprende: el peón solo va hacia adelante.'],
 ['4. La torre recoge frutas','Necesitas: una torre y 5 fichas o monedas (las frutas). Cómo se juega: reparte las frutas por el tablero; la torre las recoge moviéndose solo en línea recta. Cuenta las jugadas con el niño. Aprende: la torre va recta, adelante, atrás y a los lados.'],
 ['5. El rey va a casa','Necesitas: un rey. Cómo se juega: elige una esquina como casa; el rey llega a ella moviéndose una casilla cada vez, en cualquier dirección. Aprende: el rey se mueve solo una casilla.'],
 ['6. El alfil y su color','Necesitas: un alfil y 3 fichas en casillas de su mismo color. Cómo se juega: el alfil recoge las fichas moviéndose en diagonal. Pregunta: ¿puede llegar a una casilla del otro color? Aprende: el alfil va en diagonal y nunca cambia de color.'],
 ['7. La reina come peones','Necesitas: una reina y 4 peones contrarios quietos. Cómo se juega: la reina los captura moviéndose recta o en diagonal. Si el niño tarda, pregunta: ¿qué haría aquí la torre? ¿y el alfil? Aprende: la reina se mueve como la torre y el alfil juntos.'],
 ['8. El salto del caballo','Necesitas: un caballo y una ficha (la estrella). Cómo se juega: el caballo se mueve en forma de L, dos casillas y una de lado, hasta llegar a la estrella. Cuenta los saltos. Es el más difícil: déjalo para cuando domine los demás. Aprende: el caballo es la única pieza que salta.'],
 ['¿Cuánto tiempo jugar con un niño de 4 años?','De 5 a 10 minutos, dos o tres veces por semana. Termina cuando todavía quiere seguir y repite el ejercicio que más le guste.'],
 ['Ajedrez para niños de 3 y 4 años: ¿por dónde empezar?','A los 3 años basta con los ejercicios 1 y 2: nombres de piezas y tablero, unos 5 minutos. A los 4 años suma el peón, la torre y el rey. El alfil, la reina y el caballo pueden esperar hasta que los anteriores le salgan solos.',{note:'Más ideas: <a href="/es/ajedrez-para-preescolar/">ajedrez para preescolar (3 años)</a>.'}],
 ['¿Dónde puede jugar un niño de 4 años?',W+' Sin chat con otros jugadores. Puedes jugar gratis y sin cuenta; la cuenta solo sirve para guardar el progreso.']
 ],links:['ajedrez-para-preescolar','ajedrez-para-ninos-de-5-anos','actividades-de-ajedrez-para-ninos']}
];
