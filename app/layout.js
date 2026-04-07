export const metadata = {
  title: 'InfoSec Prep — COMP 421',
  description: 'AI-powered study guide for Information Security mid exam',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
