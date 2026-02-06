import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'HD OSS Panel',
  description: 'Painel de login HD OSS',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
