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
{slug:'mate-en-2-y-3-jugadas-ejercicios',en:null,title:'Mate en 2 jugadas: ejercicios para niños con solución | CHEZZIES',h1:'Mate en 2 jugadas: ejercicios para niños (con solución)',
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
{slug:'ejercicios-de-ajedrez-para-ninos-de-4-anos',en:'chess-for-4-year-olds',title:'Ejercicios de ajedrez para niños de 4 años: 8 juegos cortos | CHEZZIES',h1:'Ejercicios de ajedrez para niños de 4 años',
 intro:'Sí: un niño de 4 años puede hacer ejercicios de ajedrez jugando: 8 juegos cortos, una pieza cada vez.',puzzle:['checkmate',0],keep:'Seguir jugando en CHEZZIES',
 sections:[
 ['¿Puede aprender ajedrez un niño de 4 años?','Sí, si aprende jugando. A esta edad funcionan los juegos cortos con una sola pieza y una sola regla. Las partidas completas pueden esperar.'],
 ['Los 8 ejercicios de un vistazo','Hazlos en este orden, uno o dos por sesión, en un tablero de verdad.',{table:['Ejercicios de ajedrez para 4 años',['Ejercicio','Qué aprende','Tiempo'],[['1. ¿Quién es quién?','Nombres de las piezas','5 min'],['2. Arma el tablero','El tablero y las casillas','5 min'],['3. La carrera de peones','Cómo avanza el peón','10 min'],['4. La torre recoge frutas','La torre en línea recta','10 min'],['5. El rey va a casa','El rey: una casilla cada vez','5 min'],['6. El alfil y su color','El alfil en diagonal','10 min'],['7. La reina come peones','La reina (dama) suma torre y alfil','10 min'],['8. El salto del caballo','El caballo salta en L','10 min']]]}],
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
 ],links:['ajedrez-para-preescolar','ajedrez-para-ninos-de-5-anos','actividades-de-ajedrez-para-ninos']},
{slug:'reglas-basicas-del-ajedrez',en:null,title:'Reglas del ajedrez para principiantes: las 10 básicas | CHEZZIES',h1:'Reglas básicas del ajedrez para principiantes',
 intro:'Las reglas del ajedrez para principiantes caben en 10 frases: tablero, turnos, movimientos, jaque y jaque mate.',puzzle:['checkmate',1],keep:'Seguir jugando en CHEZZIES',
 sections:[
 ['¿Cuáles son las 10 reglas básicas del ajedrez?','Con estas reglas ya puedes jugar una partida completa.',{table:['Las 10 reglas básicas del ajedrez',['#','Regla'],[['1','El tablero tiene 8 × 8 casillas; la casilla clara queda abajo a la derecha.'],['2','Cada jugador tiene 16 piezas: rey, reina (dama), 2 torres, 2 alfiles, 2 caballos y 8 peones.'],['3','Empiezan las blancas y se juega por turnos, una jugada cada uno.'],['4','La torre va en línea recta, el alfil en diagonal y la reina (dama) de las dos formas.'],['5','El caballo se mueve en forma de L y es la única pieza que salta.'],['6','El rey se mueve una casilla en cualquier dirección.'],['7','El peón avanza una casilla (dos en su primera jugada) y captura en diagonal.'],['8','Para capturar, ocupas la casilla de la pieza rival.'],['9','Jaque: el rey está atacado y hay que salvarlo en la jugada siguiente.'],['10','Jaque mate: el rey está en jaque y no puede escapar. Gana quien da jaque mate.']]]}],
 ['¿Y si solo quiero 5 reglas básicas?','Estas cinco bastan para empezar.',{ol:['Empiezan las blancas.','Se juega por turnos.','Cada pieza tiene su forma de moverse.','No puedes dejar a tu rey en jaque.','Gana quien da jaque mate.']}],
 ['¿Qué reglas especiales hay?','Son tres: el enroque (el rey y una torre se mueven a la vez), la captura al paso (una captura especial de peón) y la coronación (el peón que llega al final se convierte en otra pieza, casi siempre en reina).',{note:'Paso a paso: <a href="/es/enroque-en-ajedrez/">el enroque en ajedrez</a>.'}],
 ['¿Qué es una jugada ilegal?','Una jugada que las reglas no permiten: mover una pieza como no se mueve, saltar con una pieza que no es el caballo o dejar a tu propio rey en jaque. Entre amigos, se deshace y se vuelve a jugar bien; en un torneo oficial con árbitro hay sanciones según el reglamento de la FIDE. Además, pieza tocada, pieza movida: si tocas a propósito una pieza tuya, tienes que moverla (si puede moverse).'],
 ['¿Cómo termina una partida?','Con jaque mate, cuando un jugador abandona o en tablas. Hay tablas por rey ahogado (el rey no está en jaque, pero su bando no tiene ninguna jugada legal), por acuerdo, o cuando la misma posición se repite tres veces y un jugador pide las tablas.'],
 ['¿Las reglas son distintas para niños?','No, son las mismas. Para niños conviene explicarlas una a una, con juegos cortos.',{note:'Versión para niños: <a href="/es/reglas-del-ajedrez-para-ninos/">reglas del ajedrez para niños</a>.'}],
 ['¿Dónde practicar las reglas?',W+' Aquí puedes practicar las reglas jugando: si un movimiento no se puede, el juego te explica por qué.']
 ],links:['reglas-del-ajedrez-para-ninos','como-se-mueven-las-piezas-de-ajedrez','enroque-en-ajedrez']},

{slug:'jugar-ajedrez-gratis-sin-registrarse',en:null,title:'Ajedrez online gratis sin registrarse, contra la computadora | CHEZZIES',h1:'Jugar ajedrez gratis sin registrarse',
 intro:'Sí: en CHEZZIES juegas ajedrez gratis, en español y sin registrarte; la cuenta solo guarda el progreso.',puzzle:['checkmate',2],keep:'Seguir jugando en CHEZZIES',
 sections:[
 ['Ajedrez contra la computadora para niños','Sí: en CHEZZIES los niños juegan ajedrez contra la computadora (el ordenador), gratis y sin registro. Juegas contra personajes del juego que mueve la computadora: no hay que esperar a otra persona. Hay rivales fáciles para empezar.'],
 ['¿Se puede jugar ajedrez online sin registrarse?','Sí. Abres el juego en el navegador y empiezas a jugar. Si creas una cuenta, el juego guarda tu progreso; si no, juegas igual.'],
 ['¿Qué hay en el juego?','Una aventura de ajedrez con historia y personajes, y {count} problemas con pista y respuesta. Cuando una jugada no vale, el juego te explica por qué.'],
 ['¿Es para niños?','Sí, está hecho para niños desde 3 años. No juegan con otras personas: los rivales son de la computadora y no hay chat con otros jugadores.'],
 ['¿Qué necesito para jugar?','Solo un navegador, en la computadora, la tableta o el celular. '+W]
 ],links:['ajedrez-online-para-ninos','juegos-de-ajedrez-para-ninos','problemas-de-ajedrez-para-ninos']},

{slug:'aprender-ajedrez-desde-cero',en:null,title:'Aprender ajedrez desde cero: 7 pasos | CHEZZIES',h1:'Aprender ajedrez desde cero',
 intro:'Para aprender ajedrez desde cero sigue 7 pasos: tablero, piezas, capturas, jaque, jaque mate, reglas especiales y partidas.',puzzle:['checkmate',3],keep:'Seguir jugando en CHEZZIES',
 boards:[['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1','Paso 1: el tablero','Las blancas abajo y la casilla clara en la esquina de abajo a la derecha.'],['4k3/8/8/8/8/8/8/4R1K1 b - - 0 1','Paso 4: jaque','La torre ataca al rey negro: es jaque. El rey se aparta, por ejemplo a d7.'],['R5k1/5ppp/8/8/8/8/8/6K1 b - - 0 1','Paso 5: jaque mate','La torre da jaque en la fila 8 y los peones negros cierran la salida: el rey no puede escapar.']],
 sections:[
 ['Paso 1: conoce el tablero','64 casillas en 8 filas y 8 columnas. Colócalo con la casilla clara abajo a la derecha.',{note:'Con dibujos: <a href="/es/como-colocar-las-piezas-de-ajedrez/">cómo colocar las piezas de ajedrez</a>.'}],
 ['Paso 2: aprende cómo se mueve cada pieza','Una pieza cada vez: torre, alfil, reina (dama), rey, caballo y peón.',{note:'Todas las piezas: <a href="/es/como-se-mueven-las-piezas-de-ajedrez/">cómo se mueven las piezas de ajedrez</a>.'}],
 ['Paso 3: captura y defiende','Antes de mover, mira qué piezas tuyas están atacadas y cuáles del rival puedes capturar.'],
 ['Paso 4: el jaque','Jaque es atacar al rey. Para salvarlo, puedes moverlo, capturar la pieza que ataca o poner otra pieza en medio.'],
 ['Paso 5: el jaque mate','Jaque mate es un jaque del que el rey no puede salir. Practica mates en una jugada hasta encontrarlos rápido.',{note:'Para practicar: <a href="/es/jaque-mate-en-una-jugada/">jaque mate en una jugada</a>.'}],
 ['Paso 6: las reglas especiales','Enroque, captura al paso y coronación del peón.',{note:'Todas las reglas: <a href="/es/reglas-basicas-del-ajedrez/">reglas básicas del ajedrez</a>.'}],
 ['Paso 7: juega partidas completas','Tres consejos para la apertura:',{ul:['Ocupa el centro con peones.','Saca pronto los caballos y los alfiles.','Enroca para proteger al rey.']}],
 ['¿Y si quiero enseñar ajedrez a un niño?','Los pasos son los mismos, pero más cortos y con juegos.',{note:'Para niños: <a href="/es/como-jugar-ajedrez-para-ninos/">cómo jugar ajedrez para niños</a>.'}],
 ['¿Dónde practicar desde cero?',W+' Puedes jugar sin cuenta; la cuenta solo sirve para guardar el progreso.']
 ],links:['como-jugar-ajedrez-para-ninos','como-se-mueven-las-piezas-de-ajedrez','reglas-basicas-del-ajedrez']},
// #256 (directora: solo el mate del loco; el pastor ya tiene su página). Tableros comprobados con chess.js.
{slug:'jaque-mate-en-pocas-jugadas',en:null,title:'Jaque mate en 3 jugadas: cómo se llama y cómo hacerlo | CHEZZIES',h1:'Jaque mate en 2 y 3 jugadas: cómo se llaman',
 keep:'Seguir jugando',metaDesc:'Jaque mate en 2 y en 3 jugadas: el mate del loco (negras) y su versión con blancas, con tablero y un reto para probar.',
 intro:'El jaque mate más rápido es el del loco: las negras ganan en 2 jugadas.',puzzle:['checkmate',1],
 boards:[['rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3','Mate del loco en 2 jugadas: 1. f3 e5 2. g4 Dh4#','La reina (dama) negra da jaque desde h4. El rey blanco no tiene casilla libre y nada puede tapar el jaque.'],
  ['rnbqkbnr/ppppp2p/5p2/6pQ/3PP3/8/PPP2PPP/RNB1KBNR b KQkq - 1 3','Mate en 3 jugadas con blancas: 1. e4 f6 2. d4 g5 3. Dh5#','La misma idea, pero ahora se equivocan las negras: mueven los peones de f y g y la reina (dama) blanca da mate desde h5.']],
 sections:[
 ['Jaque mate en 3 jugadas: ¿cómo se llama?','No hay un nombre aparte muy usado. Es la misma idea del mate del loco, pero con blancas: necesitan una jugada más.'],
 ['¿Cuál es el jaque mate más rápido?','El mate del loco (también lo llaman mate del tonto): 1. f3 e5 2. g4 Dh4#. Las negras dan mate en su segunda jugada. Es la partida más corta posible.'],
 ['¿Cómo leer las jugadas?','Juegan blancas contra negras; empiezan las blancas. Cada pieza tiene una letra: R rey, D reina (dama), T torre, A alfil, C caballo; el peón no lleva letra. «x» es captura y «#» es jaque mate. Por ejemplo, Dh4# significa: la reina va a la casilla h4 y da mate.'],
 ['¿Cómo hacer jaque mate en 2 jugadas?','Con negras, solo si el rival se equivoca: mueve los peones de f y g y deja libre el camino hasta su rey. Entonces la reina (dama) da jaque por la diagonal h4–e1 y el rey no tiene adónde ir.'],
 ['¿Cómo hacer jaque mate en 3 jugadas?','Con blancas, la misma idea tarda una jugada más: 1. e4 f6 2. d4 g5 3. Dh5#. Funciona solo si las negras mueven los peones de f y g y dejan libre el camino hasta su rey.'],
 ['¿Y el jaque mate en 4 jugadas?','Se llama mate del pastor: 1. e4 e5 2. Ac4 Cc6 3. Dh5 Cf6 4. Dxf7#. Solo funciona si el rival no se defiende.',{note:'Cómo se hace y cómo evitarlo: <a href="/es/jaque-mate-pastor/">jaque mate del pastor</a>.'}],
 ['¿Cómo evitar el mate del loco?','Al empezar, no muevas a la vez los peones de f y g. Es mejor empezar con los peones del centro (e y d) y sacar los caballos y los alfiles.'],
 ['¿Sirve buscar mates rápidos?','Contra alguien que ya sabe jugar, casi nunca. Pero conocerlos ayuda a tu hijo o hija a no caer en ellos y a ver por qué el rey necesita protección.'],
 ['¿Dónde practicar jaque mate?','En CHEZZIES hay {count} problemas de ajedrez para niños con pista y respuesta, también de jaque mate en una jugada.',{note:'Más ejercicios: <a href="/es/jaque-mate-en-una-jugada/">jaque mate en una jugada</a> y <a href="/es/mate-en-2-y-3-jugadas-ejercicios/">mate en 2 y 3 jugadas</a>.'}]
 ],links:['jaque-mate-pastor','jaque-mate-en-una-jugada','mate-en-2-y-3-jugadas-ejercicios']},
// #271 ajedrez educativo (la portada /es/ no se toca: congelada hasta el 27.12). Sin promesas de notas ni de IQ.
{slug:'ajedrez-educativo',en:null,title:'Ajedrez educativo para niños: en casa y en clase | CHEZZIES',h1:'Ajedrez educativo',
 eyebrow:'EN CASA Y EN CLASE',heroNote:'Gratis en el navegador · sin anuncios · desde 3 años',keep:'Seguir jugando',
 metaDesc:'Ajedrez educativo para niños: gratis en el navegador. Qué se practica jugando y cómo usarlo en casa y en clase. Sin anuncios, desde 3 años.',
 intro:'El ajedrez educativo usa partidas y retos cortos para que los niños practiquen atención, reglas y paciencia.',puzzle:['checkmate',0],
 sections:[
 ['¿Qué es el ajedrez educativo?','Es usar el ajedrez como juego para aprender, no para competir. Lo importante no es ganar, sino pensar antes de mover, respetar turnos y reglas, y saber perder.'],
 ['¿Qué practican los niños con el ajedrez?','Atención, planificar, reglas y turnos, paciencia y saber perder. Se practican jugando, sin presión por ganar.',{table:['Qué se practica jugando',['Habilidad','Cómo aparece en el tablero'],[['Atención','Mirar todo el tablero antes de mover.'],['Planificar','Pensar «si muevo aquí, ¿qué hace el rival?».'],['Reglas y turnos','Cada pieza se mueve a su manera; se juega por turnos.'],['Paciencia','Esperar su turno y no mover sin pensar.'],['Saber perder','Dar la mano y empezar otra partida.']]]}],
 ['¿El ajedrez mejora las notas?','No lo prometemos. Es un juego donde se practican hábitos útiles, pero cada niño es distinto y el resultado depende de muchas cosas.'],
 ['Ajedrez educativo en casa','Bastan de 10 a 15 minutos: una pieza nueva, un minijuego y un reto. Juega con tu hijo o hija y pregúntale por qué eligió su jugada.',{note:'Paso a paso: <a href="/es/aprender-ajedrez-para-ninos/">cómo enseñar ajedrez a niños</a>.'}],
 ['Ajedrez en la escuela: ideas para el maestro o profesor','Empieza con el tablero y los nombres de las piezas, luego una pieza por clase con un minijuego (por ejemplo, la guerra de peones). Al final de la clase, un reto corto para todo el grupo. En clase, el juego CHEZZIES se abre en el navegador: gratis, sin anuncios y sin cuenta obligatoria.',{note:'Ideas para clase: <a href="/es/actividades-de-ajedrez-para-ninos/">actividades de ajedrez para niños</a>.'}],
 ['¿Desde qué edad?','Los juegos más sencillos, como conocer el tablero y las piezas, sirven desde los 3 años, con un adulto al lado. Las partidas completas suelen llegar hacia los 5 o 6 años.',{note:'Más detalles: <a href="/es/a-que-edad-aprender-ajedrez/">a qué edad aprender ajedrez</a>.'}],
 ['¿Dónde practicar?','CHEZZIES es un juego de ajedrez para niños desde los 3 años, para usar en casa y en clase.',{ul:['Gratis y sin anuncios, en el navegador, sin descargas.','No hace falta cuenta; la cuenta solo sirve para guardar el progreso.','{count} problemas con pista y respuesta.','Juegas contra el ordenador (computadora), sin chat con otros jugadores.']}]
 ],links:['aprender-ajedrez-para-ninos','actividades-de-ajedrez-para-ninos','reglas-del-ajedrez-para-ninos']},
];
