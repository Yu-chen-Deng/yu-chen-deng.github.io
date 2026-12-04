import { execFileSync } from 'node:child_process'
import { BlockList, createConnection, createServer, isIP } from 'node:net'

const peers = new BlockList()
peers.addSubnet('100.64.0.0', 10, 'ipv4')
peers.addSubnet('fd7a:115c:a1e0::', 48, 'ipv6')

export function tailscaleDevAccess() {
  return {
    name: 'tailscale-dev-access',
    apply: 'serve',
    configureServer({ httpServer, config }) {
      httpServer?.once('listening', () => {
        const local = httpServer.address()
        if (!local || typeof local === 'string') return

        let addresses
        try {
          addresses = execFileSync('tailscale', ['ip'], {
            encoding: 'utf8',
            timeout: 1500,
            stdio: ['ignore', 'pipe', 'ignore'],
          }).trim().split(/\s+/).filter(isIP)
        } catch {
          return
        }

        for (const address of addresses) {
          const proxy = createServer((client) => {
            const family = client.remoteFamily === 'IPv6' ? 'ipv6' : 'ipv4'
            if (!client.remoteAddress || !peers.check(client.remoteAddress, family)) {
              client.destroy()
              return
            }

            // Forward the TCP stream so HTTP and HMR WebSockets share the same port.
            const upstream = createConnection({ host: local.address, port: local.port })
            client.on('error', () => upstream.destroy())
            upstream.on('error', () => client.destroy())
            client.on('close', () => upstream.destroy())
            upstream.on('close', () => client.destroy())
            client.pipe(upstream).pipe(client)
          })
          proxy.on('error', (error) => {
            config.logger.warn(`Tailscale listener on ${address}: ${error.message}`)
          })
          proxy.listen({ host: address, port: local.port, ipv6Only: true }, () => {
            const host = isIP(address) === 6 ? `[${address}]` : address
            config.logger.info(`  Tailscale: http://${host}:${local.port}/`)
          })
          httpServer.once('close', () => proxy.close())
        }
      })
    },
  }
}
