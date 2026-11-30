import { buildChatUrl } from '../../src/helpers/appData'

const at = (pathname, search = '', hash = '') => ({ pathname, search, hash })

describe('buildChatUrl', () => {
  it('opens the chat when this app is opened at its root', () => {
    expect(buildChatUrl('https://chat.example.com', at('/'))).toBe(
      'https://chat.example.com'
    )
  })

  it('opens the page of the chat a link to this app names', () => {
    expect(
      buildChatUrl(
        'https://chat.example.com',
        at('/bridge/rooms/!abc', '?via=example.com')
      )
    ).toBe('https://chat.example.com/rooms/!abc?via=example.com')
    expect(buildChatUrl('https://chat.example.com', at('/bridge'))).toBe(
      'https://chat.example.com/'
    )
  })

  it('takes /bridgeX for no link to the chat', () => {
    expect(buildChatUrl('https://chat.example.com', at('/bridgeX'))).toBe(
      'https://chat.example.com'
    )
  })

  it('never leaves the origin of the chat', () => {
    const target = new URL(
      buildChatUrl('https://chat.example.com', at('/bridge//evil.example/x'))
    )

    expect(target.origin).toBe('https://chat.example.com')
  })

  it('opens nothing but an http(s) URL', () => {
    expect(buildChatUrl('javascript:alert(1)', at('/'))).toBeNull()
    expect(buildChatUrl('javascript:alert(1)', at('/bridge/x'))).toBeNull()
    expect(buildChatUrl(undefined, at('/'))).toBeNull()
  })
})
