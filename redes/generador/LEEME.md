# Generador de publicaciones de ALGORIXIS INNOVA

- `render.js posts.json carpeta_salida`: crea una imagen 1080×1350 por publicación (Node + Playwright).
- Formato de cada publicación: `{"f": "AAAA-MM-DDTHH:MM:SS", "tag": "pilar", "t": "título de la imagen", "s": "bajada", "x": "texto del post"}`.
- Las imágenes van en `redes/` con nombre `AAAA-MM-DD-HHMM.png` y se usan desde
  `https://raw.githubusercontent.com/jonnyaguirre325-ai/algorixis-innova/main/redes/<nombre>`.

## Pilares (nichos que más rinden para pymes B2B)
IA para pymes · Calidad ISO · Humor de oficina · Antes y después · Detrás de escena · Diagnóstico gratis ·
Pregunta · Rubros · Tips · Fechas especiales. Tres por día (09:00, 13:00 y 19:30, hora de Argentina),
sin repetir pilar en el mismo día, con al menos un llamado al diagnóstico gratis cada dos días.

## Reglas
- Tono: español rioplatense (vos), cercano, sin prometer cifras que no se puedan comprobar.
- No nombrar clientes reales sin permiso. INMETAL y los clientes de Euler no se mencionan.
- Enlace oficial: https://algorixis-innova.netlify.app (#prueba-gratis, #contacto, #caso).

## Videos (Reels, TikTok, Shorts)

`node video.js videos.json ../videos` arma videos verticales de 1080x1920 con placas de 3 segundos y fundido
(necesita ffmpeg). Ver `ejemplo-videos-2026-12-18.json`. Cada video genera también una portada `-portada.jpg`.
Imágenes y videos usan la marca de la web (marca.js: fondo #0a0e14, dorado #f59e0b, Playfair Display + Inter, logo en marca/logo.png). En los títulos, *palabra* se pinta en dorado; si no hay asteriscos se pinta la última palabra.
Los videos salen sin música: se programan a las 17:00 en Facebook (Reel), Instagram (Reel), TikTok, YouTube (Short) y LinkedIn.
Todas las piezas llevan el WhatsApp de la empresa: 381 341-4585.
