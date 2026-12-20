# AlphaHome

App web de entrenamiento de fuerza en casa. El estado vive en `localStorage` (`alphahome_state_v1`, esquema v3). La interfaz está en español (es-MX).

## Catálogo de ejercicios

El catálogo (`js/data/catalog.js`) conserva los ids y nombres originales para que el historial, las plantillas y la progresión sigan funcionando.

Parte de los metadatos (nombres en español, alias de gimnasio, músculos, equipo, patrón de movimiento, mecánica/fuerza y MET) proviene del subconjunto abierto de [MoveKit Exercise Database](https://github.com/movekit-dev/exercise-database), empaquetado en `js/data/movekit.js`.

Datos de ejercicios por MoveKit (https://movekit.com), bajo licencia CC BY 4.0.

Solo se usan los campos de `data/` y `schema/` bajo CC BY 4.0. No se incluyen videos 3D, pósters, previews con marca de agua ni textos de coaching de MoveKit.

## Pruebas

```bash
node tests/migration.test.mjs
node tests/catalog.test.mjs
```
