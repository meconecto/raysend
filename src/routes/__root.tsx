import React from 'react'
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from '@tanstack/react-router'
import Footer from '../components/Footer'
import PortalFooter from '../components/PortalFooter'
import stylesHref from '../styles.css?url'
import FilePizzaQueryClientProvider from '../components/QueryClientProvider'

const title = 'RaySend: enviá archivos cifrados'
const description =
  'De tu pantalla a la suya. Los archivos viajan cifrados y no se guardan en ningún servidor.'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      { title },
      { name: 'description', content: description },
      { name: 'theme-color', content: '#001925' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { property: 'og:url', content: 'https://raysend.meconecto.net' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      {
        property: 'og:image',
        content: 'https://raysend.meconecto.net/images/og.png',
      },
    ],
    links: [
      { rel: 'stylesheet', href: stylesHref },
      { rel: 'icon', href: '/icon.svg', type: 'image/svg+xml' },
      { rel: 'apple-touch-icon', href: '/images/icon-180.png' },
    ],
  }),
  component: RootComponent,
})

export function RootDocument({
  children,
}: {
  children: React.ReactNode
}): React.ReactElement {
  return (
    <html lang="es-AR" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        <FilePizzaQueryClientProvider>
          <main>{children}</main>
          <PortalFooter />
          <Footer />
        </FilePizzaQueryClientProvider>
        <Scripts />
      </body>
    </html>
  )
}

function RootComponent(): React.ReactElement {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  )
}
