import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

import flag from 'cozy-flags'

import { buildChatUrl } from '@/helpers/appData'
import { useLoginUrl } from '@/hooks/useLoginUrl'

const Wrapper = () => {
  const embeddedAppUrl = flag('chat.embedded-app-url')

  if (embeddedAppUrl) {
    return <App url={embeddedAppUrl} />
  }

  return <LoginWrapper />
}

const LoginWrapper = () => {
  const url = useLoginUrl()

  if (!url) return null

  return <App url={url} />
}

// Twake Chat opens at its own URL, never in a frame: links to this app are
// redirected there, deep link included. The flagship app opens that other
// origin in its in-app browser
const App = ({ url }) => {
  const location = useLocation()
  const chatUrl = buildChatUrl(url, location)

  useEffect(() => {
    if (chatUrl) window.location.replace(chatUrl)
  }, [chatUrl])

  return null
}

export default Wrapper
