// Presenta a los dos navegadores para que se conecten entre ellos. Por aca no
// pasan archivos. Todo vive en memoria y nada de las personas va al registro.
import { PeerServer } from 'peer'
import { WebSocketServer } from 'ws'

const server = PeerServer({
  port: 9000,
  path: '/conexion',
  // Un mensaje de conexion ocupa pocos KB. El tope evita que llenen la memoria.
  createWebSocketServer: (options) =>
    new WebSocketServer({ ...options, maxPayload: 64 * 1024 }),
})

// Sin esto, un mensaje mal formado apaga el servicio. Solo se anota el tipo de
// error, porque el texto puede incluir parte del mensaje.
server.on('error', (error) => console.error('[conexion]', error.name))

process.on('SIGTERM', () => process.exit(0))
