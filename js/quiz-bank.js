// The answer index refers to the options in their displayed order.
function question(q, options, answer, why) {
  return { q, options, answer, why };
}

export const quizBank = {
  casquillo: [
    question("Un casquillo tiene Ø exterior 22 e interior 6 mm. ¿Cuánto mide su pared radial?", ["16 mm", "8 mm", "14 mm"], 1, "La diferencia entre diámetros incluye dos paredes. (22 − 6) / 2 = 8 mm."),
    question("¿Cómo medirías la longitud axial?", ["Entre las caras de los extremos", "Entre dos puntos del agujero", "Desde el eje al borde"], 0, "Las caras de los extremos delimitan la longitud en la dirección del eje.")
  ],
  arandela: [
    question("Si el Ø exterior permanece fijo y agrandas el agujero, ¿qué ocurre con el área plana de apoyo?", ["Aumenta", "Permanece constante", "Disminuye"], 2, "El área anular vale π(D² − d²)/4. Al aumentar d, queda menos superficie."),
    question("¿Qué tres cotas definen una arandela plana concéntrica sin otros detalles?", ["Diámetro, paso y módulo", "Diámetro exterior, interior y espesor", "Dos radios exteriores y perímetro"], 1, "Los dos diámetros definen la corona y el espesor su extensión axial.")
  ],
  hex: [
    question("¿Dónde se mide la abertura nominal para una llave fija?", ["Entre caras planas opuestas", "Entre vértices opuestos", "Entre el taladro y un vértice"], 0, "Las mordazas de la llave apoyan sobre dos caras paralelas."),
    question("Para un hexágono regular de 12 mm entre caras, ¿cómo es la distancia entre vértices opuestos?", ["Menor de 12 mm", "Igual a 12 mm", "Mayor de 12 mm"], 2, "La distancia entre vértices es 12 / cos(30°), aproximadamente 13,86 mm.")
  ],
  placa: [
    question("Tres centros alineados con paso 15 mm: ¿qué distancia hay del primero al último?", ["45 mm", "30 mm", "15 mm"], 1, "Entre tres centros hay dos intervalos. 2 × 15 = 30 mm."),
    question("Un avellanado de 90° pasa de Ø4 a Ø8. ¿Cuál es su profundidad cónica?", ["2 mm", "4 mm", "8 mm"], 0, "El semiángulo es 45°. La profundidad coincide con el incremento de radio: (8 − 4)/2 = 2 mm.")
  ],
  llavero: [
    question("¿Cómo queda la inscripción al elegir grabado?", ["A través de todo el espesor en cualquier caso", "Por encima de la cara", "Por debajo de la cara original"], 2, "La operación de corte crea un rebaje de la profundidad especificada."),
    question("Con capas uniformes de 0,20 mm, ¿a cuántas capas corresponde un relieve de 0,60 mm?", ["2", "3", "6"], 1, "0,60 / 0,20 = 3. Revisa en el laminador que se hayan generado las trayectorias de las letras.")
  ],
  viga: [
    question("En un voladizo con carga puntual en el extremo, ¿dónde es mayor el momento flector?", ["En el empotramiento", "En la punta libre", "En el centro geométrico"], 0, "El brazo de palanca de la fuerza es máximo en el empotramiento."),
    question("Se duplica el canto de una sección rectangular maciza manteniendo su ancho. ¿Por cuánto se multiplica la inercia a flexión respecto al eje paralelo al ancho?", ["2", "4", "8"], 2, "I = b·h³/12. Al duplicar h, el factor es 2³ = 8.")
  ],
  puente: [
    question("¿Qué cota representa la luz de un puente en la probeta?", ["La altura del pilar", "La distancia libre entre los apoyos", "La longitud exterior del conjunto"], 1, "La luz es el tramo que el filamento debe salvar entre apoyos."),
    question("¿Cómo compararías dos luces libres?", ["Cambiando solo la luz y conservando el perfil de impresión", "Cambiando también filamento y temperatura", "Imprimiendo cada una con una orientación desconocida"], 0, "Mantener el resto de condiciones ayuda a atribuir la diferencia de flecha o acabado a la luz.")
  ],
  calibre: [
    question("Con pasador Ø5,00 y agujero Ø5,30, ¿cuál es la holgura radial nominal?", ["0,30 mm", "0,60 mm", "0,15 mm"], 2, "La holgura diametral es 0,30 mm. Centrado el pasador, el juego por lado es 0,15 mm."),
    question("¿Cómo obtienes la holgura diametral real?", ["Restando dos diámetros nominales", "Restando el Ø medido del pasador al Ø medido del agujero", "Sumando las resoluciones de los instrumentos"], 1, "Se comparan las dos superficies de acoplamiento fabricadas y se registran las condiciones de medida.")
  ],
  escuadra: [
    question("¿Qué ajuste permite el coliso durante el montaje?", ["Desplazar el tornillo a lo largo de la ranura", "Modificar su paso de rosca", "Modificar su diámetro"], 0, "La ranura alargada admite varias posiciones del eje del tornillo antes del apriete."),
    question("Al comparar dos soportes, ¿qué condición debes igualar para estudiar el efecto del nervio en la flecha?", ["Solo el color", "Solo el nombre de la pieza", "Carga, brazo, fijación y condiciones de impresión"], 2, "La rigidez aparente depende también del empotramiento, material, orientación y distancia a la carga.")
  ],
  abrazadera: [
    question("Para un tubo Ø18 y 0,25 mm de juego radial, ¿qué diámetro interior nominal corresponde?", ["18,25 mm", "18,50 mm", "17,50 mm"], 1, "El juego radial se suma en ambos lados: 18 + 2 × 0,25 = 18,50 mm."),
    question("¿Qué comprobarías tras varios montajes?", ["Fuerza de retención y deformación residual", "Solo el tiempo estimado", "Solo el volumen CAD"], 0, "Los ciclos pueden deformar la zona flexible y variar la fuerza necesaria para sujetar el tubo.")
  ],
  organizador: [
    question("¿Cuántos compartimentos se obtienen con tres columnas y dos filas completas?", ["5", "8", "6"], 2, "Cada una de las dos filas contiene tres compartimentos."),
    question("Para repartir 60 mm interiores en tres huecos iguales con dos divisores de 3 mm, ¿cuánto mide cada hueco?", ["20 mm", "18 mm", "19 mm"], 1, "Se descuentan los divisores y se reparte el resto: (60 − 2 × 3)/3 = 18 mm.")
  ],
  corredera: [
    question("La tapa entra pero se bloquea a medio recorrido. ¿Qué medirías primero?", ["Ancho libre de las guías en varias posiciones y ancho de la tapa", "Solo el alto de la caja", "Solo el espesor del fondo"], 0, "Una guía puede estrecharse o deformarse en un punto concreto del recorrido."),
    question("Una tapa de 30 mm se centra entre caras separadas 30,60 mm. ¿Qué juego queda a cada lado?", ["0,60 mm", "1,20 mm", "0,30 mm"], 2, "Hay 0,60 mm en total y el centrado lo reparte entre ambos lados.")
  ],
  caja: [
    question("Para alojar un inserto térmico M3, ¿de dónde obtienes el diámetro piloto?", ["Siempre 3 mm", "De la ficha del inserto concreto, seguido de una probeta", "Siempre del diámetro de la cabeza del tornillo"], 1, "M3 identifica la rosca interior. El cuerpo exterior del inserto y el material condicionan el alojamiento."),
    question("¿Qué medida permite situar los postes de una PCB?", ["Distancia entre centros de sus agujeros y posición respecto a una referencia", "Solo el largo total de la placa", "Solo el diámetro de la broca"], 0, "El patrón de centros define dónde coinciden los postes con la placa real.")
  ],
  carcasa: [
    question("La placa cabe, pero su cable no se puede enchufar. ¿Qué faltó comprobar?", ["El color del conector", "El cociente largo/ancho", "El volumen del enchufe y su trayectoria de inserción"], 2, "La ventana y la zona libre deben admitir el sobremolde, su recorrido y el cable."),
    question("¿Qué dato usarías para ajustar la altura interior?", ["Solo el espesor del circuito impreso", "Altura del apoyo, componente más alto y holgura superior", "Solo el largo del cable"], 1, "Se suman las alturas desde el fondo hasta el elemento más alto y se reserva el espacio libre.")
  ],
  bisagra: [
    question("En una bisagra impresa en su posición final, ¿por qué se deja espacio entre eje y casquillo?", ["Para separar las superficies que deben girar", "Para que el eje sea más largo", "Para aumentar la superficie de fusión entre ambos"], 0, "La separación debe sobrevivir al laminado y a la impresión para que las dos partes puedan moverse."),
    question("¿Qué comprobarías en la previsualización por capas?", ["Solo cuántos colores tiene", "Solo la orientación del texto", "Que el eje no quede unido accidentalmente al casquillo"], 2, "Una trayectoria o soporte que ocupe el juego previsto puede bloquear el giro.")
  ],
  engranaje: [
    question("Un engranaje recto estándar tiene módulo 1,5 mm y 20 dientes. ¿Cuál es su diámetro primitivo?", ["20 mm", "30 mm", "33 mm"], 1, "El diámetro primitivo es m·z = 1,5 × 20 = 30 mm."),
    question("¿Qué pareja de parámetros debe coincidir en dos ruedas rectas evolventes estándar para el engrane previsto?", ["Módulo y ángulo de presión", "Solo diámetro de eje y color", "Solo número de dientes"], 0, "El dentado debe ser compatible y la distancia entre centros debe corresponder a la pareja.")
  ],
  termica: [
    question("¿Qué comparación permite estudiar el efecto de separar el DHT22 del ESP32?", ["Cambiar también la carga del ESP32", "Medir una sola vez sin referencia", "Usar la misma carga y comparar las lecturas con una referencia ambiental"], 2, "Las lecturas simultáneas con una referencia y condiciones repetidas ayudan a distinguir el sesgo térmico del cambio ambiental."),
    question("Para un DHT22 en módulo, ¿qué medirías antes de imprimir la cuna?", ["Únicamente la carcasa blanca", "La envolvente de la PCB completa, sensor y terminales", "Únicamente el grosor de la tapa"], 1, "La placa auxiliar y sus conectores pueden sobresalir del cuerpo del sensor.")
  ],
  garita: [
    question("¿Cómo estudiarías el efecto de la separación de platos sobre la temperatura?", ["Cambiando solo esa separación y registrando referencia y exposición", "Cambiando sensor, color y lugar a la vez", "Comparando solo el peso de los platos"], 0, "La exposición, la ventilación y el color también afectan al balance térmico."),
    question("¿Qué permiten los huecos laterales en la garita?", ["Sellar el sensor", "Fijar la temperatura a 20 °C", "Que circule aire alrededor del sensor"], 2, "Los aleros aportan sombra y los huecos permiten que el sensor intercambie calor con el aire.")
  ],
  carril: [
    question("¿Qué dimensiones del carril afectan directamente al agarre del clip?", ["La longitud total y su color", "El ancho entre alas y el espesor de su borde", "Solo la distancia entre taladros del carril"], 1, "Los dientes se colocan respecto a los bordes de las alas y necesitan espacio para enganchar."),
    question("¿Qué dos pruebas distinguirías en el banco?", ["Extracción perpendicular y deslizamiento longitudinal", "Dos fotografías desde el mismo lado", "Dos medidas del largo de la impresora"], 0, "Un clip puede retenerse al tirar hacia fuera y al mismo tiempo deslizarse a lo largo del carril.")
  ]
};
