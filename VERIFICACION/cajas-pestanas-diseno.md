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
