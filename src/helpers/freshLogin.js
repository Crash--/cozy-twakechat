export const getFreshLoginParams = () => {
  const urlParams = new URLSearchParams(window.location.search)

  const error = urlParams.get('error')
  const errorDescription = urlParams.get('error_description')
  const loginToken = urlParams.get('loginToken')
  const homeserver = urlParams.get('homeserver')

  const freshLoginParams = {
    error,
    errorDescription,
    loginToken,
    homeserver
  }

  return freshLoginParams
}

export const isFreshLogin = ({ freshLoginParams }) => {
  return freshLoginParams.loginToken && freshLoginParams.homeserver
}

export const cleanFreshLoginUrl = () => {
  const url = new URL(window.location.href)
  url.searchParams.delete('loginToken')
  url.searchParams.delete('homeserver')
  window.history.replaceState({}, '', url.toString())
}
