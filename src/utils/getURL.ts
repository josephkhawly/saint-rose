export const getServerSideURL = () => {
  let url = process.env.NEXT_PUBLIC_SERVER_URL

  if (!url && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  }

  if (!url) {
    url = '[REDACTED]'
  }

  return url
}

export const getClientSideURL = () => {
  const protocol = window.location.protocol
  const domain = window.location.hostname
  const port = window.location.port

  return `${protocol}//${domain}${port ? `:${port}` : ''}`
}
