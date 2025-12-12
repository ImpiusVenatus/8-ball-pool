import './globals.css'

export const metadata = {
  title: 'Classic Pool Game',
  description: 'A classic 8-ball pool game',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="shortcut icon" type="image/png" href="/assets/sprites/favicon.png"/>
      </head>
      <body style={{ backgroundColor: 'black' }}>
        {children}
      </body>
    </html>
  )
}

