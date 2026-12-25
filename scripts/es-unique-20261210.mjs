// Directora Chezzies global, 10.12.2026: Google rastreó estas 10 páginas y no las indexó («Crawled - currently not indexed», 07.12).
// Cada página recibe bloques propios que no tienen sus vecinas: tabla con datos de esa pieza, un reto con respuesta y un juego para casa.
// Cifras comprobadas en el tablero (movimientos en tablero vacío, caballo a1→b2 por búsqueda, enroque con chess.js).
export const esUnique={
'como-se-mueve-el-caballo-en-ajedrez':[
 ['¿Cuántos saltos tiene el caballo en cada casilla?','Cuanto más cerca del centro, más saltos. Por eso se dice que el caballo en el borde juega peor: tiene menos casillas a las que ir.',{table:['Saltos posibles del caballo en un tablero vacío',['Dónde está','Ejemplo','Saltos'],[['En la esquina','a1','2'],['En el borde, al lado de la esquina','b1','3'],['En el borde, más al centro','d1','4'],['Segunda fila, cerca de la esquina','b2','4'],['Segunda fila, más al centro','c2','6'],['En el centro','c3 o d4','8']]]}],
 ['Reto: ¿cuántos saltos de a1 a b2?','Las dos casillas se tocan en diagonal, así que parece fácil. Pide al niño que lo intente con un caballo en un tablero vacío antes de mirar la respuesta.',{note:'Respuesta: 4 saltos, por ejemplo a1–c2–e3–d1–b2. El caballo tarda más en ir a una casilla vecina en diagonal que a muchas lejanas.'}],
 ['Juego para casa: el caballo come monedas','Pon un caballo en una esquina y tres monedas en casillas distintas. El niño tiene que recoger las tres solo con saltos en L. Cuenta los saltos y en la siguiente ronda intenta hacerlo con menos. Empieza con monedas a un salto de distancia y aléjalas poco a poco.'],
],
'como-se-mueve-el-alfil-en-ajedrez':[
 ['¿Cuántas casillas controla el alfil?','El alfil también juega mejor en el centro: desde las diagonales largas ve más tablero.',{table:['Casillas del alfil en un tablero vacío',['Dónde está','Ejemplo','Casillas'],[['En la esquina','a1','7'],['Un paso hacia el centro','b2','9'],['Dos pasos hacia el centro','c3','11'],['En el centro','d4','13']]]}],
 ['Alfil bueno y alfil malo','Si tus peones están en casillas del mismo color que tu alfil, le tapan las diagonales y el alfil se queda encerrado: se llama «alfil malo». Si los peones están en casillas del otro color, el alfil tiene el camino libre: «alfil bueno». Para un niño basta una idea: antes de mover un peón, mira si le tapa el camino a su alfil.'],
 ['Reto: ¿adónde puede llegar el alfil de c1?','El alfil blanco empieza en c1, una casilla oscura. ¿Puede llegar a h6? ¿Y a c2?',{note:'Respuesta: a h6 sí, en una sola jugada, si la diagonal d2–e3–f4–g5 está libre. A c2 nunca: c2 es una casilla clara y este alfil vive siempre en las oscuras.'}],
],
'como-se-mueve-la-torre-en-ajedrez':[
 ['¿Por qué la torre siempre tiene 14 casillas?','En un tablero vacío la torre ve su fila entera y su columna entera: 7 casillas en cada una, 14 en total, esté donde esté. Es la única pieza que no gana casillas al ir al centro. Lo que importa para la torre son las líneas libres: una columna sin peones se llama «columna abierta» y es el mejor sitio para una torre.'],
 ['Reto: de a1 a h8 en dos jugadas','Una torre está en a1 y el tablero está vacío. ¿Cómo llega a h8, la esquina contraria?',{note:'Respuesta: hay dos caminos, a1–a8–h8 o a1–h1–h8. La torre nunca llega a una casilla en diagonal en una sola jugada, pero a cualquier casilla del tablero llega en dos como mucho.'}],
 ['La escalera: jaque mate con dos torres','Es el primer mate que muchos niños aprenden solos. Las dos torres se turnan: una da jaque en una fila y la otra corta la fila siguiente, como si subieran una escalera, hasta empujar al rey contrario al borde del tablero. Consejo para el niño: si el rey se acerca a una torre, llévala lejos, al otro lado de la misma fila.'],
],
'como-se-mueve-la-reina-en-ajedrez':[
 ['¿Cuánto más se mueve la reina que las demás piezas?','Desde el centro del tablero vacío, la reina llega a casi el doble de casillas que la torre.',{table:['Casillas desde d4 en un tablero vacío',['Pieza','Casillas'],[['Reina (dama)','27'],['Torre','14'],['Alfil','13'],['Caballo','8'],['Rey','8']]]}],
 ['¿Se puede tener más de una reina?','Sí. Cuando un peón llega a la última fila se convierte en otra pieza, y casi siempre se elige una reina. Así un jugador puede tener dos reinas o más en el tablero. Muchos tableros traen una reina de más para esto; si no, se usa una torre tumbada o cualquier marca.'],
 ['Reto: la reina en la esquina','Una reina está en a1 y el tablero está vacío. ¿A cuántas casillas puede ir?',{note:'Respuesta: 21. Siete por la fila, siete por la columna y siete por la diagonal larga. En el centro, en d4, son 27.'}],
],
'como-se-mueve-el-peon-en-ajedrez':[
 ['¿Qué es la captura al paso?','Es una regla especial del peón. Si un peón contrario avanza dos casillas desde su casilla inicial y queda justo al lado de tu peón, puedes capturarlo como si hubiera avanzado solo una. Solo se puede hacer en la jugada siguiente; después ya no. Para los niños pequeños puede esperar hasta que jueguen partidas completas.'],
 ['¿Qué pasa cuando el peón llega al final?','Se corona: se cambia por una reina, una torre, un alfil o un caballo del mismo color. No puede quedarse como peón ni convertirse en rey. Por eso un peón que nadie puede parar vale mucho más que un punto.',{table:['Jugadas que necesita un peón blanco para coronar',['Desde','Jugadas hasta la fila 8'],[['Fila 2 (su casilla inicial)','5 (la primera puede ser de dos casillas)'],['Fila 4','4'],['Fila 6','2'],['Fila 7','1']]]}],
 ['Juego para casa: guerra de peones','Cada jugador pone solo sus ocho peones en su fila de siempre. Gana quien lleve primero un peón a la última fila. Se aprende lo más importante del peón: avanza recto, captura en diagonal y no puede retroceder.'],
],
'como-se-mueve-el-rey-en-ajedrez':[
 ['¿Cuántas casillas tiene el rey?','El rey se mueve una casilla, así que en el borde tiene menos salidas. Por eso el jaque mate casi siempre se da con el rey en el borde o en una esquina.',{table:['Casillas del rey en un tablero vacío',['Dónde está','Ejemplo','Casillas'],[['En la esquina','a1','3'],['En el borde','e1','5'],['En el centro','d4','8']]]}],
 ['Jaque, jaque mate y rey ahogado','Jaque: el rey está atacado y hay que salvarlo en la siguiente jugada. Jaque mate: el rey está atacado y no hay forma de salvarlo; la partida termina. Rey ahogado: no le toca estar en jaque, pero el jugador no tiene ninguna jugada legal; la partida termina en tablas, nadie gana. Es el error más típico de los niños que van ganando: tienen muchas piezas, encierran al rey sin darle jaque y la partida acaba en empate.'],
 ['¿Cuándo debe salir el rey?','Al principio, quieto y protegido, muchas veces después del enroque. Al final de la partida, cuando quedan pocas piezas, el rey se vuelve un luchador más: camina al centro y ayuda a sus peones a coronar.'],
],
'enroque-en-ajedrez':[
 ['Enroque corto y largo: casillas exactas','En los dos enroques el rey se mueve dos casillas y la torre pasa por encima de él.',{table:['Dónde termina cada pieza',['Enroque','Rey','Torre','Se escribe'],[['Corto, blancas','e1 → g1','h1 → f1','O-O'],['Largo, blancas','e1 → c1','a1 → d1','O-O-O'],['Corto, negras','e8 → g8','h8 → f8','O-O'],['Largo, negras','e8 → c8','a8 → d8','O-O-O']]]}],
 ['¿Qué casillas tienen que estar libres y sin ataque?','Para el enroque corto, f1 y g1 tienen que estar vacías y sin ataque enemigo. Para el largo, b1, c1 y d1 tienen que estar vacías, pero solo c1 y d1 tienen que estar sin ataque: por b1 pasa la torre, no el rey. Además, el rey no puede enrocarse estando en jaque.'],
 ['Reto: ¿se puede enrocar?','Las blancas tienen el rey en e1 y las torres en a1 y h1, sin mover. Un alfil negro ataca la casilla b1 y nada más. ¿Pueden enrocarse corto? ¿Y largo?',{note:'Respuesta: las dos. Por b1 solo pasa la torre, y la regla solo mira las casillas por donde pasa el rey: e1, d1 y c1 en el enroque largo.'}],
],
'como-colocar-las-piezas-de-ajedrez':[
 ['¿En qué casilla empieza cada pieza?','Las negras quedan como en un espejo: cada pieza frente a la misma pieza blanca.',{table:['Casillas iniciales',['Pieza','Blancas','Negras'],[['Torres','a1 y h1','a8 y h8'],['Caballos','b1 y g1','b8 y g8'],['Alfiles','c1 y f1','c8 y f8'],['Reina (dama)','d1','d8'],['Rey','e1','e8'],['Peones','Toda la fila 2','Toda la fila 7']]]}],
 ['Tres errores frecuentes al colocar','El tablero girado: la casilla de la esquina derecha de cada jugador tiene que ser clara. El rey y la reina cambiados: la reina va en la casilla de su color. Los caballos y los alfiles cambiados: desde la esquina el orden es torre, caballo, alfil, como una familia que se acerca a los reyes.'],
 ['Juego para casa: carrera de colocar','Mezcla las piezas fuera del tablero. Cada jugador coloca las suyas y el otro revisa con la lista: torres en las esquinas, reina en su color, reyes frente a frente. Gana quien termina sin errores. Con niños pequeños, cuenten juntos las piezas al final: 16 cada uno.'],
],
'piezas-de-ajedrez-nombres':[
 ['Nombres en español e inglés, y su letra','Las letras sirven para escribir las jugadas, por ejemplo Cf3: el caballo va a f3.',{table:['Las seis piezas',['Pieza','En inglés','Letra en español','Letra en inglés','Cuántas tiene cada jugador'],[['Rey','King','R','K','1'],['Reina o dama','Queen','D','Q','1'],['Torre','Rook','T','R','2'],['Alfil','Bishop','A','B','2'],['Caballo','Knight','C','N','2'],['Peón','Pawn','sin letra','sin letra','8']]]}],
 ['¿Por qué la reina se escribe con D?','En la notación en español se usa D, de «dama», aunque muchos niños y familias la llamen reina. Los dos nombres son correctos. En inglés el caballo se escribe con N y no con K, porque la K ya es del rey (King).'],
 ['Juego: adivina la pieza','Un adulto describe una pieza sin decir su nombre y el niño la señala. Por ejemplo: «salta por encima de las demás» (caballo), «siempre se queda en su color» (alfil), «hay ocho y nunca retroceden» (peón), «si la atrapan, termina la partida» (rey). Después cambian los papeles.'],
],
'ajedrez-para-preescolar':[
 ['Plan de cuatro semanas para preescolar','Dos o tres sesiones cortas por semana. Si una semana cuesta, se repite: no hay prisa.',{table:['Plan de cuatro semanas',['Semana','Qué aprender','Juego de la semana'],[['1','Nombres de las piezas y el tablero','Adivina la pieza'],['2','El peón y la torre','Guerra de peones'],['3','El alfil y la reina','Torre contra peones'],['4','El caballo y el rey','El caballo come monedas']]]}],
],
};
