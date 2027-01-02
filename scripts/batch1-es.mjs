// Lote 1 de páginas nuevas (director appdir 08.12.2026, plan appseo #3197, hipótesis #330–345).
// Cada página: su propio reto del juego (puzzle:[tema, índice]) + botón «Seguir jugando en el juego».
// Reglas: español neutro, tú, reina (dama); sin «seguro/segura»; sin «la cuenta es opcional»; solo hechos del juego.
import {ES_WHERE_PLAY as W} from './guides-es.mjs';
// #862: положение после каждого хода, проверено chess.js в batch13.test.mjs
export const pastorBoards=[
 ['rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2','1. e4 e5','Los dos peones del centro salen.'],
 ['r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq - 2 3','2. Ac4 Cc6','El alfil blanco mira a f7.'],
 ['r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4','3. Dh5 Cf6','La reina también mira a f7. El caballo ataca a la reina, pero no protege f7.'],
 ['r1bqkb1r/pppp1Qpp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 4','4. Dxf7#','Jaque mate.'],
];
export const batch1Es=[
{slug:'jaque-mate-en-una-jugada',en:null,title:'Jaque mate en una jugada: ejercicios para niños | CHEZZIES',h1:'Jaque mate en una jugada',
 intro:'Un jaque mate en una jugada es una posición donde un solo movimiento deja al rey atacado y sin salida.',puzzle:['checkmate',4],
 sections:[
 ['¿Qué es un jaque mate en una jugada?','Es un ejercicio: ves una posición y buscas la única jugada que da jaque mate al momento. El rey contrario queda atacado, no puede moverse a otra casilla, nadie puede capturar a la pieza que ataca y nada puede ponerse en medio.'],
 ['¿Cómo se busca el mate en una jugada?','Usa siempre el mismo orden. 1) Mira todas las jugadas que dan jaque. 2) Para cada jaque, cuenta adónde puede escapar el rey. 3) Comprueba si alguna pieza puede capturar a la que da jaque o taparlo. Si el rey no tiene ninguna salida, encontraste el mate.'],
 ['Los mates en una jugada más comunes',"Hay unos pocos dibujos que se repiten mucho. Conocerlos ayuda a verlos rápido.",{table:['Mates en una jugada que más se repiten',['Nombre','Cómo es'],[['Mate del pasillo','Una torre o la reina (dama) llega a la última fila y el rey está encerrado por sus propios peones.'],['Mate con la reina pegada al rey','La reina se pone al lado del rey y otra pieza la protege, así el rey no puede capturarla.'],['Mate de la escalera','Dos torres (o torre y reina) empujan al rey fila por fila hasta el borde.'],['Mate de la torre en el borde','La torre da jaque en la fila del borde y el rey no puede salir porque sus propios peones lo tapan.']]]}],
 ['¿A qué edad puede un niño resolver mates en una jugada?','Muchos niños de 5 o 6 años ya los resuelven cuando conocen cómo se mueven las piezas y qué es el jaque. Empieza con posiciones de pocas piezas y una sola idea.',{note:'Más por edades: <a href="/es/a-que-edad-aprender-ajedrez/">¿a qué edad aprender ajedrez?</a>'}],
 ['Errores típicos al buscar el mate','Dar el primer jaque que aparece sin contar las salidas del rey. Olvidar que el rey puede capturar a una pieza que no está protegida. No ver que otra pieza puede ponerse en medio.'],
 ['¿Dónde hay más ejercicios de mate en una jugada?','En CHEZZIES hay {count} problemas de ajedrez para niños con pista y respuesta; los de jaque mate están en la Fortaleza del Jaque Mate.',{note:'Todos los temas: <a href="/es/problemas-de-ajedrez-para-ninos/">problemas de ajedrez para niños</a>.'}]
 ],links:['problemas-de-ajedrez-para-ninos','jaque-mate-pastor','mate-en-2-y-3-jugadas-ejercicios'],
 // #733 24.12: 4 mini-boards of common mates, each checked with chess.js (isCheckmate)
 boardsNote:'Cuatro mates muy comunes. Cada tablero muestra la posición justo después del mate. Mira dónde está el rey negro y por qué no escapa.',
 boards:[
  ['4R1k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1','Mate del pasillo: torre en la última fila','El rey negro está en g8. La torre blanca da jaque desde e8. El rey no escapa: sus propios peones f7, g7 y h7 le tapan la salida, y la torre vigila f8. Si el rey se mueve a h8, la torre lo sigue viendo.'],
  ['4k3/4Q3/4K3/8/8/8/8/8 b - - 0 1','Mate de la reina con ayuda del rey','El rey negro está en e8 y la reina blanca, justo delante, en e7. La reina controla todas las casillas de alrededor. El rey no puede capturarla porque el rey blanco en e6 la protege.'],
  ['R3k3/8/4K3/8/8/8/8/8 b - - 0 1','Mate de la torre en el borde','El rey negro está en el borde, en e8. La torre da jaque desde a8 y vigila toda la fila. El rey blanco en e6 vigila d7, e7 y f7. No queda ninguna casilla libre.'],
  ['6rk/5Npp/8/8/8/8/8/6K1 b - - 0 1','Mate del caballo: el rey bloqueado por sus piezas','El rey negro está en h8 y el caballo blanco da jaque desde f7. El rey no escapa: la torre en g8 y los peones en g7 y h7 son del rey negro. Ocupan las casillas vecinas, y el rey no puede ir a ninguna. Nadie puede capturar al caballo.']]},

{slug:'reglas-del-ajedrez-para-ninos',en:'chess-rules-for-kids',title:'Reglas del ajedrez para niños: explicadas fácil | CHEZZIES',h1:'Reglas del ajedrez para niños',
 intro:'Las reglas del ajedrez para niños caben en diez frases: tablero, turnos, movimientos, jaque, jaque mate y tablas.',puzzle:['checkmate',1],
 sections:[
 ['¿Cuáles son las reglas básicas del ajedrez?','Estas son las reglas que necesita un niño para su primera partida.',{table:['Las reglas del ajedrez en 10 frases',['#','Regla'],[['1','Se juega en un tablero de 8 × 8 casillas, con la casilla clara en la esquina inferior derecha.'],['2','Cada jugador tiene 16 piezas: rey, reina (dama), 2 torres, 2 alfiles, 2 caballos y 8 peones.'],['3','Empiezan las blancas y luego se juega por turnos, una jugada cada uno.'],['4','Cada pieza tiene su forma de moverse; solo el caballo salta.'],['5','Se captura poniendo tu pieza en la casilla de una pieza contraria.'],['6','Un peón que llega a la última fila se convierte en otra pieza, casi siempre en reina.'],['7','Jaque: el rey está atacado y hay que salir del ataque en la siguiente jugada.'],['8','No se puede hacer una jugada que deje a tu propio rey en jaque.'],['9','Jaque mate: el rey está en jaque y no puede salir. La partida termina.'],['10','Tablas (empate): por ejemplo, cuando un jugador no tiene jugadas legales y su rey no está en jaque (rey ahogado).']]]}],
 ['¿Cómo se mueven las piezas?','Cada pieza tiene su regla: la torre en línea recta, el alfil en diagonal, la reina (dama) en las dos, el caballo en L, el rey una casilla y el peón hacia adelante.',{note:'Cada pieza con su dibujo: <a href="/es/como-se-mueven-las-piezas-de-ajedrez/">cómo se mueven las piezas de ajedrez</a>.'}],
 ['¿Qué son las reglas especiales?','Hay tres: el enroque (el rey y una torre se mueven en la misma jugada), la captura al paso de un peón y la coronación del peón. Los niños pequeños pueden aprenderlas cuando ya juegan partidas completas.',{note:'Paso a paso: <a href="/es/enroque-en-ajedrez/">el enroque en ajedrez</a>.'}],
 ['¿Cómo se gana una partida de ajedrez?','Con jaque mate, o cuando el otro jugador se rinde. Si nadie puede ganar, la partida es tablas.'],
 ['¿Cómo explicar las reglas a un niño pequeño?','Una regla por día y con un juego. Por ejemplo, la guerra de peones enseña cómo avanzan y capturan los peones. Las reglas que el niño usa jugando se recuerdan mejor que las que solo escucha.',{note:'Una primera partida, paso a paso: <a href="/es/como-jugar-ajedrez-para-ninos/">cómo jugar ajedrez para niños</a>.'}],
 ['¿Dónde puede practicar las reglas un niño?',W+' El tablero solo acepta jugadas legales, así que el niño aprende las reglas jugando.']
 ],links:['como-jugar-ajedrez-para-ninos','como-se-mueven-las-piezas-de-ajedrez','enroque-en-ajedrez']},

{slug:'ajedrez-para-ninos-de-5-anos',en:null,title:'Ajedrez para niños de 5 años: cómo empezar | CHEZZIES',h1:'Ajedrez para niños de 5 años',
 intro:'El ajedrez para niños de 5 años empieza con una pieza por sesión: en pocas semanas ya entienden el jaque y el jaque mate.',puzzle:['checkmate',2],
 sections:[
 ['¿Puede aprender ajedrez un niño de 5 años?','Sí. A esta edad muchos niños aprenden una pieza por sesión y, en unas semanas, entienden el jaque y el jaque mate. Las partidas completas pueden llegar más tarde.'],
 ['¿Qué aprender a los 5 años?','Este orden funciona bien.',{table:['Plan para un niño de 5 años',['Semana','Qué aprender','Juego'],[['1','Tablero y nombres de las piezas','Busca la pieza: el niño la nombra y la coloca.'],['2','Peones','Guerra de peones: gana el primero que llega al otro lado.'],['3','Caballo','El caballo hambriento: captura peones saltando en L.'],['4','Alfil y torre','Torre contra peones.'],['5','Reina (dama) y rey','Atrapa al rey: rey y reina contra rey.'],['6','Jaque y jaque mate','Mates en una jugada con pocas piezas.']]]}],
 ['¿Cuánto tiempo jugar con un niño de 5 años?','Sesiones cortas, de 10 a 15 minutos, dos o tres veces por semana. Termina cuando todavía quiere seguir.'],
 ['¿Cómo hacer que no se aburra?','Cada pieza puede tener una historia, y cada sesión termina con un juego que el niño puede ganar. Corrige una sola cosa por partida.'],
 ['¿Qué hacer si se frustra al perder?','Pon nombre a lo que siente, haz una pausa corta y busca juntos una buena jugada suya en la partida. Ganar a veces también importa: juega minijuegos con pocas piezas.'],
 ['¿Dónde puede jugar un niño de 5 años?',W],
 ],links:['ajedrez-para-preescolar','ajedrez-para-ninos-de-6-anos','a-que-edad-aprender-ajedrez']},

{slug:'jaque-mate-pastor',en:null,title:'Jaque mate del pastor: cómo se hace y cómo evitarlo | CHEZZIES',h1:'Jaque mate del pastor',
 intro:'El jaque mate del pastor: mate en cuatro jugadas con la reina (dama) y el alfil, 1. e4 e5 2. Ac4 Cc6 3. Dh5 Cf6 4. Dxf7#.',puzzle:['defense',0],
 boards:[['r1bqkb1r/pppp1Qpp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 4','El mate del pastor, posición final','La reina (dama) blanca en f7, protegida por el alfil de c4. El rey negro no puede capturarla ni escapar.']],
 sections:[
 ['¿Qué es el mate del pastor?','Es un jaque mate muy rápido que sorprende a muchos principiantes. Las blancas atacan la casilla f7, que al principio solo defiende el rey negro.'],
 ['¿Cuáles son las jugadas del mate del pastor?','Una forma muy común es esta: 1. e4 e5 2. Ac4 Cc6 3. Dh5 Cf6 4. Dxf7#. La reina (dama) captura el peón de f7 y el alfil la protege.',{table:['',['Jugada','Blancas','Negras','Qué pasa'],[['Jugada 1','e4','e5','Nada todavía: las blancas abren paso al alfil y a la reina.'],['Jugada 2','Ac4','Cc6','El alfil apunta a f7.'],['Jugada 3','Dh5','Cf6, el error','Las blancas amenazan mate en f7. El caballo ataca a la reina, pero no protege f7.'],['Jugada 4','Dxf7#','—','Es jaque mate. Solo el rey puede alcanzar a la reina, pero no puede capturarla: el alfil la protege.']]],boards:pastorBoards}],
 ['¿Cómo evitar el mate del pastor?','Mira siempre qué atacan las piezas contrarias. Si la reina y el alfil apuntan a f7, defiende esa casilla. Estas tres defensas funcionan:',{ol:['<b>3... g6</b> (en vez de 3... Cf6). El peón corta el camino a f7 y ataca a la reina. Si ella va a f3 para amenazar f7 otra vez, juega 4... Cf6: el caballo se pone en medio.','<b>3... De7</b> (en vez de 3... Cf6). Tu reina protege f7.','<b>2... Cf6</b> (en vez de 2... Cc6). El caballo vigila h5: si la reina va allí, la capturas.'],note:'No hace falta asustarse: la reina blanca sale muy pronto y puedes atacarla.'}],
 ['Jaque mate pastor con negras','Las negras pueden usar la misma idea contra el peón de f2, con la reina (dama) y el alfil de c5. Funciona solo si las blancas no protegen bien f2; si se defienden, la reina negra, que salió pronto, puede perder tiempo.'],
 ['¿Por qué se llama mate del pastor?','Es un nombre tradicional: un mate tan sencillo y rápido que lo conoce casi cualquier principiante. En otros idiomas tiene otros nombres, por ejemplo «mate del escolar».'],
 ['¿Es buena idea intentar el mate del pastor?','Contra un rival que lo conoce, no: la reina sale demasiado pronto y pierde tiempo. Es mejor sacar primero los caballos y los alfiles. Pero conocerlo ayuda a no caer en él.'],
 ['¿En qué se diferencia del mate del tonto?','El mate del tonto es todavía más rápido, en dos jugadas, y solo pasa si las blancas mueven mal los peones de f y g. El mate del pastor necesita cuatro jugadas y la ayuda del alfil.'],
 ['¿Dónde practicar la defensa?','En CHEZZIES, la Fortaleza de la Defensa tiene retos de defender al rey.',{note:'Más ejercicios: <a href="/es/jaque-mate-en-una-jugada/">jaque mate en una jugada</a>.'}]
 ],links:['jaque-mate-en-una-jugada','reglas-del-ajedrez-para-ninos','problemas-de-ajedrez-para-ninos']},

{slug:'ajedrez-para-ninos-de-6-anos',en:null,title:'Ajedrez para niños de 6 años: plan y juegos | CHEZZIES',h1:'Ajedrez para niños de 6 años',
 intro:'El ajedrez para niños de 6 años ya incluye partidas completas con ayuda y mates sencillos.',puzzle:['checkmate',3],
 sections:[
 ['¿Qué puede hacer un niño de 6 años en ajedrez?','Recordar cómo mueven todas las piezas, entender el jaque y jugar una partida completa con un adulto al lado. Algunos ya ven una captura gratis o un mate en una jugada.'],
 ['¿Cómo enseñar ajedrez a un niño de 6 años?','Repasa una pieza al principio de cada sesión, enseña una idea nueva y termina con una partida corta o un reto. Si ya conoce las piezas, pasa a jaque mate y capturas.',{note:'El orden completo: <a href="/es/aprender-ajedrez-para-ninos/">cómo enseñar ajedrez a niños</a>.'}],
 ['Plan de un mes para un niño de 6 años','',{table:['Un mes de ajedrez a los 6 años',['Semana','Idea','Práctica'],[['1','Repaso de las piezas','Guerra de peones y caballo contra peones.'],['2','Jaque y cómo salir de él','Tres formas: mover el rey, capturar o tapar.'],['3','Jaque mate en una jugada','Un reto al día.'],['4','Primera partida completa','Despacio, hablando en voz alta.']]]}],
 ['¿Cuánto debe durar una sesión?','Entre 15 y 20 minutos suele estar bien a esta edad. Mejor varias sesiones cortas que una larga.'],
 ['¿Qué hacer si quiere ganar siempre?','Juega minijuegos donde el niño puede ganar y, en las partidas, no te dejes ganar: juega más lento y explica tus jugadas. Al final, busca con tu peque su mejor jugada.'],
 ['¿Dónde puede jugar un niño de 6 años?',W+' En la Arena puede jugar partidas completas contra rivales de computadora.']
 ],links:['ajedrez-para-ninos-de-5-anos','ajedrez-para-ninos-de-7-anos','jaque-mate-en-una-jugada']},

// #594 (20.12, director 203): 10 activities as own H2 with age · minutes · what you need.
{slug:'actividades-de-ajedrez-para-ninos',en:null,title:'Actividades de ajedrez para niños: 10 ideas | CHEZZIES',h1:'Actividades de ajedrez para niños',
 intro:'10 actividades de ajedrez para niños, en casa o en clase: juegos con pocas piezas, retos y una partida guiada. Cada una dice la edad, los minutos y qué necesitas.',puzzle:['double-attack',0],
 sections:[
 ['Las 10 actividades de un vistazo','Solo necesitas un tablero y unas piezas, o la pantalla.',{table:['10 actividades de ajedrez para niños',['Actividad','Qué enseña','Edad'],[['Busca la pieza','Nombres de las piezas','3+'],['Ordena la fila','Colocar las piezas','4+'],['Guerra de peones','Cómo avanzan y capturan los peones','5+'],['Caballo hambriento','El salto en L','5+'],['Torre contra peones','Líneas rectas','5+'],['Atrapa al rey','Jaque y jaque mate','6+'],['Mate en una jugada','Buscar el mate','6+'],['Caza de horquillas','Un ataque doble','7+'],['Partida hablada','Explicar cada jugada en voz alta','6+'],['Mini torneo en familia','Jugar por turnos y dar la mano','7+']]]}],
 ['1. Busca la pieza','<strong>3+ años · 5 minutos · un tablero con todas las piezas.</strong> Di el nombre de una pieza y el niño la encuentra y la levanta. Luego cambian los papeles: él pregunta y tú buscas. Si ya las conoce, añade el color: «la torre negra».'],
 ['2. Ordena la fila','<strong>4+ años · 5–10 minutos · las 16 piezas de un color.</strong> Mezcla las piezas y pide al niño que ponga las 8 piezas grandes en la primera fila: torres en las esquinas, después caballos, alfiles, reina y rey. Los 8 peones van delante, en la segunda fila. Una pista que ayuda: la reina va en la casilla de su color.',{note:'Más: <a href="/es/como-colocar-las-piezas-de-ajedrez/">cómo colocar las piezas</a>.'}],
 ['3. Guerra de peones','<strong>5+ años · 10 minutos · 8 peones por jugador.</strong> Solo se juega con peones. Avanzan hacia delante, capturan en diagonal hacia delante y, la primera vez que se mueve cada peón, puede avanzar una o dos casillas. Gana quien lleve primero un peón a la última fila. Si ningún peón puede moverse, gana quien tenga más peones.'],
 ['4. Caballo hambriento','<strong>5+ años · 10 minutos · un caballo y 6–8 peones.</strong> Pon un caballo y varios peones quietos en el tablero. El niño salta en L y captura un peón en cada jugada. ¿Cuántos saltos necesita para capturarlos todos? Cuenta en voz alta.'],
 ['5. Torre contra peones','<strong>5+ años · 10 minutos · una torre y 3–4 peones.</strong> Tú juegas con los peones y el niño con una torre. Los peones intentan llegar al otro lado; la torre los caza moviéndose en línea recta. Luego intercambian los papeles.'],
 ['6. Atrapa al rey','<strong>6+ años · 10–15 minutos · dos reyes y una torre.</strong> El niño juega con su rey y la torre contra tu rey solo. Primero aprende a dar jaque; luego a empujar al rey contrario hasta el borde y darle jaque mate. Avanza despacio: una idea por sesión. Cuidado con el ahogado: si el rey contrario no puede moverse pero no está en jaque, la partida es tablas.'],
 ['7. Mate en una jugada','<strong>6+ años · 5–10 minutos · un tablero o la pantalla.</strong> Prepara una posición en la que se pueda dar jaque mate con una sola jugada y pregunta: «¿qué jugada gana?». Si se equivoca, pregunta adónde puede escapar el rey.',{note:'Más: <a href="/es/problemas-de-ajedrez-para-ninos/">problemas de ajedrez para niños</a>.'}],
 ['8. Caza de horquillas','<strong>7+ años · 10 minutos · un caballo y dos piezas contrarias.</strong> Coloca dos piezas contrarias y pide al niño que encuentre la casilla desde la que su caballo ataca a las dos a la vez. Esa jugada se llama horquilla (en algunos países, tenedor).'],
 ['9. Partida hablada','<strong>6+ años · 15 minutos · un tablero.</strong> Juega con el niño una partida en la que cada uno dice en voz alta por qué hace su jugada: «muevo el alfil porque ataca a tu torre». Así se acostumbra a pensar antes de mover y a explicar sus ideas.'],
 ['10. Mini torneo en familia','<strong>7+ años · 30–40 minutos · uno o dos tableros y una hoja.</strong> Tres o cuatro jugadores juegan todos contra todos, con partidas cortas. Antes y después de cada partida se dan la mano. Apunta los resultados en una hoja y celebra la mejor jugada, no solo al ganador.'],
 ['¿Cómo organizar una actividad de ajedrez en clase?','Grupos de dos, una actividad de 10 minutos y una regla nueva por sesión. Al final, cada pareja cuenta una buena jugada que hizo.'],
 ['¿Dónde hay actividades de ajedrez en línea?',W+' Cada fortaleza tiene retos de una idea: jaque mate, horquilla, clavada, ataque doble y defensa.']
 ],links:['juegos-de-ajedrez-para-ninos','ejercicios-de-ajedrez-para-ninos','ajedrez-para-preescolar']},

{slug:'ejercicios-de-ajedrez-para-ninos',en:null,title:'Ejercicios de ajedrez para niños: por niveles | CHEZZIES',h1:'Ejercicios de ajedrez para niños',
 intro:'Ejercicios de ajedrez por niveles: movimientos, jaque mate, horquilla, clavada y defensa, con pista y respuesta.',puzzle:['fork',1],
 sections:[
 ['¿Qué ejercicios de ajedrez hacer con un niño?','Empieza por los movimientos y sube de nivel poco a poco.',{table:['Ejercicios por nivel',['Nivel','Ejercicio','Cuándo pasar al siguiente'],[['1','¿Adónde puede ir esta pieza? Contar casillas','Acierta con todas las piezas'],['2','Captura gratis: ¿qué pieza puedes capturar sin perder nada?','Lo ve sin ayuda'],['3','Jaque mate en una jugada','Resuelve 4 de 5'],['4','Horquilla: una pieza ataca dos','Resuelve 4 de 5'],['5','Clavada y ataque doble','Resuelve 4 de 5'],['6','Defensa: salvar al rey o a una pieza','Resuelve 4 de 5']]]}],
 ['¿Cuántos ejercicios al día?','Tres o cuatro bien pensados valen más que veinte rápidos. Pide al niño que diga la jugada antes de mover.'],
 ['¿Cómo ayudar sin dar la respuesta?','Haz preguntas: «¿Qué piezas pueden dar jaque?», «¿Adónde puede escapar el rey?». Usa la pista solo después de un intento.'],
 ['¿Qué es una horquilla?','Una jugada en la que una pieza ataca dos piezas contrarias a la vez. El caballo es el que más horquillas hace, porque salta.'],
 ['¿Dónde hay ejercicios de ajedrez para niños?','En CHEZZIES hay {count} problemas de ajedrez para niños con pista y respuesta, por temas.',{note:'Todos los temas: <a href="/es/problemas-de-ajedrez-para-ninos/">problemas de ajedrez para niños</a>. Solo mates: <a href="/es/jaque-mate-en-una-jugada/">jaque mate en una jugada</a>.'}]
 ],links:['problemas-de-ajedrez-para-ninos','jaque-mate-en-una-jugada','actividades-de-ajedrez-para-ninos']},

{slug:'libros-de-ajedrez-para-ninos',en:'chess-books-for-kids',title:'Libros de ajedrez para niños: cómo elegir por edad | CHEZZIES',h1:'Libros de ajedrez para niños',
 intro:'Un buen libro de ajedrez para niños tiene dibujos grandes, una idea por página y ejercicios con solución.',puzzle:['pin',0],
 sections:[
 ['¿Cómo elegir un libro de ajedrez para un niño?','Mira la edad y lo que el niño ya sabe.',{table:['Qué libro buscar según la edad',['Edad','Qué buscar'],[['3–5','Cuentos con piezas como personajes, mucho dibujo, poco texto.'],['5–7','Un movimiento por capítulo, diagramas grandes, juegos para hacer con un adulto.'],['7–9','Reglas completas, primeros mates y tácticas con ejercicios resueltos.'],['9–12','Libros de ejercicios por temas: mates, horquillas, clavadas, finales sencillos.']]]}],
 ['¿Qué libros clásicos de ajedrez hay?','Algunos títulos conocidos: «Bobby Fischer enseña ajedrez» (ejercicios de mate paso a paso), los de Murray Chandler para niños, como «Chess for Children» y «How to Beat Your Dad at Chess». Comprueba en tu librería si hay edición en español.'],
 ['¿Qué tiene que tener un buen libro de ejercicios?','Diagramas claros, una pregunta por diagrama, soluciones al final y dificultad que sube poco a poco.'],
 ['¿Libro o juego en la pantalla?','Se complementan. El libro ayuda a pensar sin prisa; la pantalla comprueba cada jugada al momento. Muchos niños leen un capítulo y luego lo prueban en el tablero.'],
 ['¿Dónde practicar lo que dice el libro?',W+' Hay {count} problemas de ajedrez para niños con pista y respuesta.',{note:'Por temas: <a href="/es/problemas-de-ajedrez-para-ninos/">problemas de ajedrez para niños</a>.'}]
 ],links:['cuento-de-ajedrez-para-ninos','problemas-de-ajedrez-para-ninos','aprender-ajedrez-para-ninos']},

{slug:'ajedrez-para-colorear',en:null,title:'Ajedrez para colorear: dibujos para imprimir gratis | CHEZZIES',h1:'Ajedrez para colorear',
 intro:'Seis dibujos para imprimir y colorear: rey, reina (dama), torre, alfil, caballo y peón.',puzzle:['checkmate',0],coloring:true,
 heroExtra:'<a class="cta ws-print-outline" href="/downloads/ajedrez-para-colorear.pdf" download>Descargar PDF</a><button type="button" class="cta ws-print ws-print-outline">Imprimir láminas</button><p class="cta-trust">PDF gratis, 6 láminas</p>',trust:'Nuestro juego de ajedrez en línea: desde 3 años · Gratis · Sin registro · Sin anuncios',  // 865

 sections:[
 ['¿Para qué sirve colorear ajedrez?','Para niños de 3 a 5 años, colorear es una forma tranquila de conocer las piezas antes de jugar: el niño mira la forma de la torre, la cruz del rey o la corona de la reina (dama).'],
 ['Ideas para colorear','',{table:['5 ideas de ajedrez para colorear',['Idea','Qué aprende el niño'],[['Colorear un tablero de 8 × 8 alternando claro y oscuro','Que las casillas cambian de color y la esquina inferior derecha es clara'],['Dibujar y colorear las 6 piezas','Nombres y formas'],['Colorear el camino de la torre','Que la torre va en línea recta'],['Colorear las casillas del alfil','Que el alfil siempre está en su color'],['Colorear las casillas adonde puede saltar el caballo (hasta 8)','El salto en L']]]}],
 ['¿Cómo hacer una lámina en casa?','Dibuja una cuadrícula de 8 × 8 en una hoja, pon una pieza en el centro y pide al niño que coloree las casillas adonde puede ir. Luego comprueba con tu peque en un tablero.'],
 ['¿Qué hacer después de colorear?','Pasar a mover las piezas de verdad, una por sesión.',{note:'Ideas para empezar: <a href="/es/ajedrez-para-preescolar/">ajedrez para preescolar</a> y <a href="/es/piezas-de-ajedrez-nombres/">nombres de las piezas</a>.'}],
 ['¿Dónde pueden ver las piezas en movimiento?',W]
 ],links:['piezas-de-ajedrez-nombres','ajedrez-para-preescolar','actividades-de-ajedrez-para-ninos']},

{slug:'cuento-de-ajedrez-para-ninos',en:null,title:'Cuento de ajedrez para niños: el caballo que saltaba | CHEZZIES',h1:'Cuento de ajedrez para niños',
 intro:'Un cuento corto para leer en voz alta: cada pieza del tablero enseña cómo se mueve.',puzzle:['fork',0],
 sections:[
 ['El caballo que saltaba','En un reino de 64 casillas vivían dos ejércitos, uno blanco y uno negro. La torre caminaba siempre derecho, sin girar. El alfil se deslizaba en diagonal y nunca cambiaba de color. La reina (dama), la más fuerte, iba recto o en diagonal, tan lejos como quería. El rey, en cambio, daba un pasito cada vez.'],
 ['El problema del pequeño caballo','Un día los peones cerraron el camino y nadie podía pasar. «Yo no puedo», dijo la torre. «Yo tampoco», dijo el alfil. Entonces el pequeño caballo dio dos pasos adelante, uno de lado… ¡y saltó por encima de todos! Desde ese día, el caballo es la única pieza que salta.'],
 ['El final del cuento','Al otro lado, el caballo vio al rey negro y a su torre en la misma línea de casillas. Con un salto se puso donde atacaba a los dos a la vez. Los niños del reino lo llamaron «horquilla», y el caballo se hizo famoso.'],
 ['Preguntas para después del cuento','¿Qué pieza camina derecho? ¿Cuál nunca cambia de color? ¿Por qué el caballo pudo pasar? Pide al niño que mueva cada pieza en el tablero como en el cuento.'],
 ['¿Cómo usar cuentos para enseñar ajedrez?','Una pieza, una historia. A los 3 o 4 años los cuentos ayudan a recordar los movimientos antes de jugar partidas.',{note:'Más ideas: <a href="/es/ajedrez-para-preescolar/">ajedrez para preescolar</a> y <a href="/es/como-se-mueve-el-caballo-en-ajedrez/">cómo se mueve el caballo</a>.'}],
 ['¿Hay un juego con una historia?',W+' El niño elige un héroe y recorre un mapa con fortalezas de ajedrez.']
 ],links:['como-se-mueve-el-caballo-en-ajedrez','libros-de-ajedrez-para-ninos','ajedrez-para-preescolar']},

{slug:'mejor-app-de-ajedrez-para-ninos',en:null,title:'Mejor app de ajedrez para niños: cómo elegir | CHEZZIES',h1:'La mejor app de ajedrez para niños: cómo elegir',
 intro:'La mejor app de ajedrez depende de la edad: mira precio, anuncios, chat y cómo enseña.',puzzle:['defense',1],
 sections:[
 ['¿Qué mirar antes de elegir una app de ajedrez para niños?','Estas preguntas sirven para cualquier app.',{table:['Lista para elegir una app de ajedrez',['Pregunta','Por qué importa'],[['¿Es gratis o tiene compras dentro?','Evita sorpresas en la cuenta'],['¿Tiene anuncios?','Los anuncios distraen y llevan a otras páginas'],['¿Hay chat con desconocidos?','Para niños pequeños, mejor sin chat'],['¿Qué datos pide para empezar?','Cuantos menos datos del niño, mejor'],['¿Enseña o solo deja jugar?','Un principiante necesita retos cortos y pistas'],['¿Funciona en tu aparato?','Celular, tablet o computadora'],['¿Es para su edad?','Dibujos y textos claros para un niño pequeño']]]}],
 ['¿App descargada o juego en el navegador?','Un juego en el navegador no necesita instalar nada y funciona en la computadora (u ordenador) y en el celular (o móvil). Una app descargada puede funcionar sin internet. Las dos opciones sirven; lo importante es lo de la lista.'],
 ['¿Cómo es CHEZZIES según esta lista?','Es gratis, no tiene anuncios ni chat con otros jugadores, funciona en el navegador sin descargas y los rivales de la Arena son de computadora. Puedes jugar sin cuenta; la cuenta solo sirve para guardar el progreso. Enseña con retos cortos de una idea y {count} problemas con pista y respuesta.',{note:'Esta lista de criterios es nuestra, y CHEZZIES es nuestro juego. Más para familias: <a href="/es/padres/">página para padres</a>.'}],
 ['¿Qué app es mejor para un niño de 3 o 4 años?','Una con dibujos grandes, sin textos largos y con un adulto al lado. A esta edad basta con conocer las piezas jugando.',{note:'Ideas: <a href="/es/ajedrez-para-preescolar/">ajedrez para preescolar</a>.'}],
 ['¿Cuánto tiempo de pantalla?','Para el ajedrez, sesiones cortas de 10 a 20 minutos según la edad suelen ser suficientes.']
 ],links:['ajedrez-online-para-ninos','padres','juegos-de-ajedrez-para-ninos']},

{slug:'clases-de-ajedrez-para-ninos',en:null,title:'Clases de ajedrez para niños: cómo elegir | CHEZZIES',h1:'Clases de ajedrez para niños',
 intro:'Una buena clase de ajedrez para niños es corta, juega mucho y enseña una idea cada vez.',puzzle:['pin',1],
 sections:[
 ['¿Qué tipos de clases de ajedrez hay?','',{table:['Tipos de clases de ajedrez para niños',['Tipo','Para quién'],[['Club o escuela de ajedrez','Niños que quieren jugar con otros niños y torneos'],['Clase extraescolar en el colegio','Principiantes, con compañeros de clase'],['Profesor particular','Niños que avanzan rápido o tienen poco tiempo'],['Clases en línea con profesor','Familias lejos de un club'],['Práctica en casa con un juego','Antes de una clase o entre clases']]]}],
 ['¿Cómo saber si una clase es buena?','El niño juega en cada clase, el profesor explica con ejemplos sencillos, hay ejercicios para casa y el grupo es del mismo nivel. Pregunta si puedes ver una clase de prueba.'],
 ['¿Desde qué edad hay clases de ajedrez?','Muchas escuelas aceptan niños desde los 5 o 6 años. Antes de esa edad, el juego en casa con un adulto suele funcionar mejor.',{note:'Por edades: <a href="/es/a-que-edad-aprender-ajedrez/">¿a qué edad aprender ajedrez?</a>'}],
 ['¿Se puede aprender sin clases?','Sí. Muchos niños aprenden las reglas en casa con un adulto, un libro o un juego, y van a un club cuando quieren jugar con otros.',{note:'Paso a paso: <a href="/es/aprender-ajedrez-para-ninos/">cómo enseñar ajedrez a niños</a>.'}],
 ['¿Dónde practicar entre clases?',W+' Hay {count} problemas de ajedrez para niños con pista y respuesta.']
 ],links:['aprender-ajedrez-para-ninos','a-que-edad-aprender-ajedrez','libros-de-ajedrez-para-ninos']},

{slug:'ajedrez-para-ninos-de-8-a-12-anos',en:null,title:'Ajedrez para niños de 8 a 12 años: guía | CHEZZIES',h1:'Ajedrez para niños de 8 a 12 años',
 intro:'Entre los 8 y los 12 años un niño puede aprender las reglas en pocas sesiones y empezar con tácticas.',puzzle:['double-attack',1],
 sections:[
 ['¿Qué puede aprender un niño de 8 a 12 años?','Todas las reglas, incluidas el enroque y la captura al paso, y las primeras tácticas: horquilla, clavada y ataque doble. Muchos empiezan a pensar dos o tres jugadas por adelantado.'],
 ['Plan por edades','',{table:['Ajedrez de 8 a 12 años',['Edad','Objetivo','Práctica'],[['8–9','Partidas completas y mates básicos','Mates en una jugada, partidas contra la computadora'],['9–10','Horquillas y clavadas','Ejercicios por tema, 3 o 4 al día'],['10–11','Aperturas por principios','Desarrollar piezas, enrocar, controlar el centro'],['11–12','Planes y finales sencillos','Rey y torre contra rey; anotar partidas']]]}],
 ['¿Qué ajedrez comprar para un niño de 8 a 12 años?','A esta edad ya sirve un tablero de tamaño normal. Fíjate en cuatro cosas.',{table:['',['Qué mirar','Por qué'],[['Tamaño: casillas de 5 a 6 cm','Es la medida que recomienda la FIDE, la Federación Internacional de Ajedrez, para torneos. Las piezas caben sin chocar.'],['Piezas: forma clásica','Se reconocen de un vistazo y son como las de los clubes y los libros.'],['Material: plástico o madera','El plástico aguanta golpes y se limpia fácil. La madera pesa más y es más delicada.'],['Plegable o enrollable','Se guarda en poco espacio y se lleva a la escuela o al club.']]],note:'Mira también que el tablero tenga letras y números en los bordes: ayudan a leer y anotar las jugadas.'}],
 ['¿Cuánto tiempo practicar?','De 20 a 30 minutos, dos o tres veces por semana, es una buena base. Si el niño quiere más, un club permite jugar con otros.',{note:'Cómo elegir: <a href="/es/clases-de-ajedrez-para-ninos/">clases de ajedrez para niños</a>.'}],
 ['¿Es tarde para empezar a los 10 o 12 años?','No. A esta edad las reglas llegan rápido, y nunca es tarde para empezar.'],
 ['¿Cómo mantener la motivación?','Retos con una meta clara, partidas contra rivales de su nivel y revisar juntos una buena jugada después de cada partida.'],
 ['¿Dónde puede practicar?',W+' La Arena tiene partidas completas contra rivales de computadora y las fortalezas, retos de táctica.']
 ],links:['ajedrez-para-ninos-de-7-anos','a-que-edad-aprender-ajedrez','ejercicios-de-ajedrez-para-ninos']},

{slug:'ajedrez-para-ninos-de-7-anos',en:null,title:'Ajedrez para niños de 7 años: cómo enseñar | CHEZZIES',h1:'Ajedrez para niños de 7 años',
 intro:'A los 7 años muchos niños aprenden todas las piezas en pocas semanas y juegan partidas completas.',puzzle:['fork',2],
 sections:[
 ['¿Qué puede hacer un niño de 7 años en ajedrez?','Aprender cómo mueve cada pieza en unas semanas, jugar partidas completas y empezar a ver tácticas sencillas, como la horquilla.'],
 ['¿Cómo enseñar ajedrez a un niño de 7 años?','Dos piezas por sesión, después jaque y jaque mate, y luego partidas completas. Al final de cada partida, busca con tu peque una buena jugada.',{note:'El orden completo: <a href="/es/aprender-ajedrez-para-ninos/">cómo enseñar ajedrez a niños</a>.'}],
 ['Plan de tres semanas','',{table:['Ajedrez a los 7 años',['Semana','Qué aprender'],[['1','Todas las piezas y cómo capturan'],['2','Jaque, jaque mate y enroque'],['3','Partidas completas y primeras horquillas']]]}],
 ['¿Cuánto debe durar una sesión?','De 15 a 20 minutos suele estar bien a los 7 años.'],
 ['¿Qué hacer si pierde muchas partidas?','Elige rivales de su nivel. Contra la computadora, empieza por los rivales más fáciles.'],
 ['¿Dónde puede jugar un niño de 7 años?',W]
 ],links:['ajedrez-para-ninos-de-6-anos','ajedrez-para-ninos-de-8-a-12-anos','reglas-del-ajedrez-para-ninos']}
];
