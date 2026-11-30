export const buildAppUrl = async ({ orgId, domain }) => {
  return new URL(`https://chat-${orgId}.tc-apps.${domain}`)
}

const BRIDGE_ROUTE_PREFIX = '/bridge'

/**
 * The page of the chat to open: the chat, or, for a link to this app under
 * `#/bridge/`, that page of the chat, as the bridge did for the frame. Null
 * for anything but an http(s) URL: never a script from a flag.
 */
export const buildChatUrl = (url, { pathname, search, hash }) => {
  if (!/^https?:\/\//.test(url ?? '')) return null
  const isBridge =
    pathname === BRIDGE_ROUTE_PREFIX ||
    pathname.startsWith(`${BRIDGE_ROUTE_PREFIX}/`)
  if (!isBridge) return url
  const target = new URL(url)
  target.pathname = pathname.slice(BRIDGE_ROUTE_PREFIX.length) || '/'
  target.search = search
  target.hash = hash
  return target.toString()
}
