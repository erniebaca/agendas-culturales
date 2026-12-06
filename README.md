# Agendas culturales CDMX y Madrid

Páginas estáticas con los eventos culturales de los próximos 10 días.

- `cdmx/` — Agenda cultural de la Ciudad de México
- `madrid/` — Agenda cultural de Madrid
- `data/cdmx.json` y `data/madrid.json` — los eventos de cada agenda

Cada carpeta se publica como un sitio de Netlify (Base directory = `cdmx` o `madrid`, sin comando de build).

Cada vez que se abre, la página lee su archivo de `data/` desde GitHub
(`https://raw.githubusercontent.com/erniebaca/agendas-culturales/main/data/<ciudad>.json`).
La tarea programada de cada jueves solo actualiza ese JSON; el `netlify.toml` de cada carpeta
hace que Netlify no vuelva a publicar cuando el cambio está fuera de la carpeta del sitio.
La lista de eventos dentro de `index.html` es solo un respaldo por si GitHub no responde.

Formato de `data/<ciudad>.json`: `actualizado` (AAAA-MM-DD), `proxima` (texto de la línea
"Próxima actualización…"), `fuentes` (texto del pie) y `events` (un objeto por línea, con las
mismas claves que usa la página: t, c, v, m, p, d, u, free, s o r).
Las páginas son bilingües (selector ESP/ENG). Cada archivo tiene también `proxima_en` y `fuentes_en`,
y cada evento un objeto `en` con la traducción: `t` y `d` siempre, y `p`, `h` o `fin` cuando tienen texto.
