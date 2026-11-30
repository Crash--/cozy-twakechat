import React from 'react'

import Buttons from 'cozy-ui/transpiled/react/Buttons'
import Empty from 'cozy-ui/transpiled/react/Empty'
import { useI18n } from 'twake-i18n'

import Chat from './Icons/Chat'

const OpenChat = ({ href }) => {
  const { t } = useI18n()

  return (
    <Empty centered icon={Chat} title={t('OpenChat.title')}>
      <Buttons component="a" href={href} label={t('OpenChat.button')} />
    </Empty>
  )
}

export default OpenChat
