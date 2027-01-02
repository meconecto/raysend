# RaySend

Fork de [FilePizza](https://github.com/kern/filepizza) con la marca RaySend y en español. Corre en https://raysend.meconecto.net.

## Qué cambia respecto del original

- **Colores y tipografía:** `src/styles.css`. Redefine los grises `stone` de Tailwind, así la mayoría de los componentes no se toca.
- **Logo:** `src/components/Logo.tsx`, `Spinner.tsx` (el avión que avanza con la transferencia) y `Wordmark.tsx`. El ícono y la vista previa están en `public/`.
- **Textos:** en español, dentro de cada componente. Las pruebas buscan esos mismos textos.
- **Pie:** `src/components/PortalFooter.tsx` muestra el logo de RayApps, que lleva a [rayapps.meconecto.net](https://rayapps.meconecto.net), y el contador de usos, que `src/portal.ts` y `src/hooks/useUses.ts` le piden al portal. Un envío suma un uso cuando llega completo por primera vez; el aviso no dice nada del archivo ni de las personas. La dirección se define al compilar con `VITE_PORTAL_URL`; vacía, no se pide nada.
- **Conexión entre navegadores:** `raysend/conexion` reemplaza a `0.peerjs.com`, el servicio público que usa el original. Presenta a los dos navegadores en `/conexion/`, sin guardar nada. Los archivos no pasan por ahí: van directo o, si la red no lo permite, cifrados por coturn. Sus versiones están en `raysend/conexion/package.json` y se actualizan a mano.
- Solo modo oscuro y un solo enlace, el corto.

La lógica de transferencia (`src/protocol`, `src/channel.ts`, `src/routes/api.*`) no se modifica.

## Actualizar

Cada lunes `.github/workflows/raysend-actualizar.yml` revisa si FilePizza tiene cambios. Si los hay, prueba fusionarlos, corre las pruebas y abre un pull request con el resultado. Se acepta con _merge commit_, no _squash_.

## Despliegue

Dokploy usa `raysend/docker-compose.yml` y necesita la variable `TURN_SECRET`.

Corre en el servidor `meconecto`. Los navegadores necesitan llegar a los puertos 3478 (TCP y UDP) y 61000 a 61100 (UDP). Si cambia la IP pública del servidor, hay que actualizar `--external-ip` en ese archivo.
