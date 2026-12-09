// Lote 2 de páginas nuevas (hipótesis #255…). Mismas reglas que el lote 1:
// español neutro, tú, reina (dama); sin «seguro/segura»; solo hechos del juego.
// #255: posiciones de mate en 2 y 3 comprobadas con chess.js (única primera jugada, todas las respuestas) —
// test: scripts/batch2-mates.test.mjs (npm test).
export const mate23=[
 // [fen, jugadas, primera jugada (SAN inglés), solución en español]
 ['6k1/8/8/8/8/8/2R4R/4K3 w - - 0 1',2,'Rc7','1. Tc7 Rf8 2. Th8#. La primera torre cierra la fila 7 y la segunda da mate en la fila 8: es el mate de la escalera.'],
 ['7k/4Q3/8/4K3/8/8/8/8 w - - 0 1',2,'Kf6','1. Rf6 Rg8 2. Dg7#. El rey blanco se acerca para proteger a la reina (dama); el rey negro solo puede ir a g8.'],
 ['7k/8/1p6/p1p2K2/8/8/3R4/8 w - - 0 1',2,'Kg6','1. Rg6. Jueguen lo que jueguen las negras (un peón o Rg8), 2. Td8#. El rey blanco quita las casillas g7 y h7, y la torre da mate en la fila 8.'],
 ['k7/8/8/3K2R1/8/8/8/8 w - - 0 1',3,'Kc6','1. Rc6. Si 1... Rb8, 2. Ta5 Rc8 3. Ta8#. Si 1... Ra7, 2. Tg8 Ra6 3. Ta8#. Primero el rey, después la torre.']
];
const B=mate23.map(([fen,n],i)=>[fen,`Ejercicio ${i+1}: mate en ${n}`,`Juegan las blancas y dan jaque mate en ${n} jugadas. La solución está al final de la página.`]);
export const batch2Es=[
{slug:'mate-en-2-y-3-jugadas-ejercicios',en:null,title:'Mate en 2 y 3 jugadas: ejercicios para niños | CHEZZIES',h1:'Mate en 2 y 3 jugadas: ejercicios para niños',
 intro:'Ejercicios de jaque mate en 2 y 3 jugadas para niños: la primera jugada prepara y la última da mate.',puzzle:['checkmate',6],
 boards:B,
 sections:[
 ['¿Qué es un jaque mate en 2 jugadas?','Es un problema de ajedrez: juegan las blancas y dan jaque mate en su segunda jugada, responda lo que responda el rival. La primera jugada no tiene que ser jaque. Muchas veces encierra al rey o acerca otra pieza.'],
 ['¿Cómo resolver un problema de mate en 2?','Sigue siempre el mismo orden. 1) Cuenta las casillas adonde puede ir el rey contrario. 2) Busca una jugada que le quite esas casillas sin darle ninguna nueva. 3) Prueba cada respuesta del rival y busca el mate. 4) Si una respuesta se escapa, vuelve al paso 2 con otra jugada.'],
 ['¿Y el mate en 3 jugadas?','Es la misma idea con un paso más: dos jugadas para preparar y la tercera da mate. En los finales con rey y torre, primero se acerca el rey y después la torre empuja al rey contrario al borde.'],
 ['¿Cuándo empezar con mates en 2 y 3 jugadas?','Cuando el niño ya resuelve mates en una jugada sin ayuda. Empieza con pocas piezas, como en los ejercicios de esta página, y uno o dos problemas por día.',{note:'Antes, el paso anterior: <a href="/es/jaque-mate-en-una-jugada/">jaque mate en una jugada</a>.'}],
 ['Errores típicos','Dar jaque en la primera jugada solo porque se puede: a veces el rey escapa. Olvidar una respuesta del rival, sobre todo las jugadas de peón. Dejar al rey contrario sin jugadas y sin jaque: eso es rey ahogado, y la partida termina en tablas.'],
 ['Una actividad con estos ejercicios','Pon una posición en un tablero de verdad. Tu peque prueba su primera jugada y tú respondes con la mejor defensa. Si encuentra el mate, en el siguiente ejercicio te toca a ti.'],
 ['Soluciones','',{table:['Soluciones de los ejercicios',['Ejercicio','Solución'],mate23.map(([,n,,s],i)=>[`${i+1}. Mate en ${n}`,s])]}],
 ['¿Dónde hay más ejercicios de jaque mate?','En CHEZZIES hay {count} problemas de ajedrez para niños con pista y respuesta; los de jaque mate están en la Fortaleza del Jaque Mate.',{note:'Otro mate rápido de la apertura: <a href="/es/jaque-mate-pastor/">el mate del pastor</a>.'}]
 ],links:['jaque-mate-en-una-jugada','jaque-mate-pastor','ejercicios-de-ajedrez-para-ninos']}
];
