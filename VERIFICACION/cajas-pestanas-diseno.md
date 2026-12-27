# Cajas: pestañas, ventilación y medidas grandes

Guion aprobado el 27 de diciembre de 2026. Se trabaja en la rama `cajas-pestanas`; se publica todo junto y con permiso.

1. **Caja ESP32 + DHT22**: sujeción por bridas o pestañas y altura de la caja con apoyos proporcionales.
2. **Ventilación**: ranuras giradas dentro de la cara (45° como máximo en paredes) y texto calado.
3. **Medidas** hasta el tamaño de la cama elegida.
4. **Pestañas en «Pieza nueva»**, como una operación más.
5. **Comprobar y publicar**, una sola vez.

Común a todas: los diseños, enlaces, QR y documentos guardados dan la misma pieza que antes; las cotas nuevas están en la
hoja de FreeCAD y Claude puede cambiarlas; Taller y FreeCAD construyen lo mismo.

## Fase 1

### Cotas nuevas de `termica`

| Cota | Clave | De partida | Intervalo |
|---|---|---|---|
| Altura de la caja | `boxH` | 24 | 24–100 |
| Sujeción de la placa | `hold` | Bridas | Bridas, Pestañas |
| Grosor de la placa | `boardT` | 1,6 | 0,8–2,4 |
| Ancho de cada pestaña | `tabW` | 4 | 3–8 |
| Grosor de la pestaña | `tabT` | 1 | 0,8–2 |
| Cuánto pisa el gancho | `tabHook` | 0,6 | 0,3–1 |

### Altura
`H0` es la altura que ya calculaba la caja y `H = max(H0, boxH)`. Con 24, el valor de partida, siempre manda `H0`: por eso
los diseños sin estas cotas no cambian. Los apoyos miden `S = stand·H/H0`. La pestaña y la ventana USB parten de `S`, así
que suben con ellos; el gancho no crece, porque la placa es la misma. Taller muestra en el campo la altura real.

### Pestañas
Dos, junto a las esquinas del extremo contrario al USB, porque en el centro está el módulo de la antena. Nacen del fondo:
una pared de 2 mm casi no cede. El gancho tiene 45° por debajo, para imprimirse sin soportes, y una rampa por arriba.
Con pestañas no se abren los pasos de brida de la placa.

La flexión en la base es `ε = 1,5·tabT·tabHook/L²`, con `L = S + boardT + 0,1 + tabHook`. La pestaña se dobla entre capas,
donde la pieza es más débil. Se avisa por encima de 1,5 % (PLA), 2 % (ABS/ASA) o 2,5 % (PETG) y no se admite más de 4 %.
Son límites orientativos: la fuerza del «clic» se comprueba imprimiendo la probeta.

### Compatibilidad
- Un JSON o un enlace sin estas cotas toma los valores de partida.
- Un documento de FreeCAD anterior conserva su árbol mientras las cotas nuevas no tengan efecto. Cuando lo tienen, se
  añaden a la hoja y se rehace solo el cuerpo de la base.
- El banco anuncia `cotas_termica`. Si no lo hace, Taller no envía una caja con pestañas o más alta: pide actualizarlo.

## Fase 2
### Ranuras giradas y texto calado
Un módulo en Taller (`js/ventilacion.js`) y su gemelo en el banco (`ventilacion.py`) dan las mismas formas a la caja, la
carcasa, la Caja ESP32 y «Pieza nueva». El ángulo se mide desde la vertical de la cara. Con 0° salen las ranuras de siempre.

- **Paredes:** de −45° a 45°. El campo no admite más y explica el motivo. El texto va siempre recto.
- **Tapas y fondos:** cualquier ángulo, porque se imprimen tumbados.
- **Texto:** hasta 12 caracteres y letra de 8 mm como mínimo. Una tira vertical sujeta cada isla (A, O, 8…); se detecta por
  el contorno, no por una lista de letras. Si no cabe, el aviso dice el tamaño máximo.
- **Paso de aire:** la superficie abierta en mm², a la vista en Taller y en lo que mide Claude.

Las ranuras horizontales en pared que ya tuviera una pieza se abren con un aviso, pero no se pueden volver a elegir.

### Compatibilidad
Una caja o una carcasa guardada como bloque con el banco 1.4.0 no trae estas cotas: el motor del banco las completa.

## Fase 3
### Medidas hasta la cama
Las cotas que dan tamaño a la pieza llegan a 1000 mm, y Taller las limita a lo que cabe en la impresora elegida con el giro
actual (`js/medidas.js`). Holguras, ganchos, dientes y módulos conservan sus límites, que dependen del encaje.

- Cada cuerpo se compara con la cama por separado. Si solo caben sueltos, se avisa y se exporta igual. La bisagra se
  imprime montada y debe caber entera.
- Un diseño guardado que no quepa se abre con un aviso: el límite solo se aplica a la cota que se cambia.
- Aviso de pieza esbelta: 60 mm o más de alto y más de cuatro veces su lado menor.
- El banco no conoce la impresora: acepta hasta 1000 mm y dice a Claude en cuáles cabe (`impresoras`).

## Fase 4
### «Pestaña», una operación más de «Pieza nueva»
El perfil y la flexión son los de la Caja ESP32. Se coloca por el **borde de la placa**, que es lo que se mide con el calibre,
y se elige hacia dónde mira el gancho. La repetición en X y en Y sirve para poner dos.

- Solo en caras horizontales: en una pared quedaría en el aire al imprimir.
- `under` es la altura de los apoyos y no se liga a los salientes, que pueden ser varios y distintos.
- Detrás de la pestaña se reserva lo que se aparta al encajar la placa.
- No se admite más de un 4 % de flexión y se avisa según el material, como en la fase 1.
- El banco anuncia `pestanas`. Si no lo hace, Taller pide actualizarlo antes de enviar la pieza.
