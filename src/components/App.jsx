import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

import flag from 'cozy-flags'

import OpenChat from '@/components/OpenChat'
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
// Still on screen after it: the flagship app opened the chat in its in-app
// browser, or the page did not leave
const STILL_HERE_MS = 1500

const App = ({ url }) => {
  const location = useLocation()
  const chatUrl = buildChatUrl(url, location)
  const [isStillHere, setIsStillHere] = useState(false)

  useEffect(() => {
    if (!chatUrl) return undefined
    window.location.replace(chatUrl)
    const timer = setTimeout(() => setIsStillHere(true), STILL_HERE_MS)
    return () => clearTimeout(timer)
  }, [chatUrl])

  return isStillHere ? <OpenChat href={chatUrl} /> : null
}

export default Wrapper
