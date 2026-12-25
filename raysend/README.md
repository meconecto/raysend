# RaySend

Fork de [FilePizza](https://github.com/kern/filepizza) con la marca RaySend y en español. Corre en https://raysend.meconecto.net.

## Qué cambia respecto del original

- **Colores y tipografía:** `src/styles.css`. Redefine los grises `stone` de Tailwind, así la mayoría de los componentes no se toca.
- **Logo:** `src/components/Logo.tsx`, `Spinner.tsx` (el avión que avanza con la transferencia) y `Wordmark.tsx`. El ícono y la vista previa están en `public/`.
- **Textos:** en español, dentro de cada componente. Las pruebas buscan esos mismos textos.
- Solo modo oscuro y un solo enlace, el corto.

La lógica de transferencia (`src/protocol`, `src/channel.ts`, `src/routes/api.*`) no se modifica.

## Actualizar

Cada lunes `.github/workflows/raysend-actualizar.yml` revisa si FilePizza tiene cambios. Si los hay, prueba fusionarlos, corre las pruebas y abre un pull request con el resultado. Al aceptarlo (con _merge commit_, no _squash_), hay que tocar **Deploy** en Dokploy (proyecto raysend): por ahora el despliegue no arranca solo con cada push.

## Despliegue

Dokploy usa `raysend/docker-compose.yml` y necesita la variable `TURN_SECRET`.
