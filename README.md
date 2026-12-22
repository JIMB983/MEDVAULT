# MedVault — Atlas Clínico Personal

Sitio web estático, rápido y sin dependencias externas diseñado para consulta médica por especialidades.

## Estructura de carpetas

- `index.html`, `styles.css`, `app.js`: Motor y diseño de MedVault (Modo Claro Crema/Turquesa y Modo Oscuro Grafito/Turquesa).
- `temas/catalogo.json`: Índice de todos los temas publicados.
- `temas/pediatria/`, `temas/ginecologia/`, `temas/medicina-interna/`, `temas/farmacologia/`: Tus fichas clínicas en formato Markdown (`.md`).

## Cómo agregar o editar un tema desde la web

1. Entra a tu página de **MedVault** y haz clic en **+ Nuevo tema** (o **Editar tema**).
2. Redacta usando la barra de botones tipo Word (`H2`, `Negrita`, `Tabla`, `Alarma`, `Perla`).
3. Haz clic en **↓ Descargar .md** y sube ese archivo a la carpeta correspondiente en GitHub (por ejemplo `temas/pediatria/`).
4. Si es un **tema nuevo**, haz clic también en **↓ catalogo.json** y reemplaza `temas/catalogo.json` en GitHub.
5. En ~30 segundos tu web se actualizará automáticamente en todos tus dispositivos.
