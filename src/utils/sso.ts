export const ssoLoginNewWindow = (params: { url: string; token: string }) => {
  const w = window.open(params.url)
  window.addEventListener(
    'message',
    (e) => {
      console.log(e)
      if (e.data === 'window:loaded') {
        w?.postMessage(
          {
            token: params.token,
          },
          '*',
        )
      }
    },
    false,
  )
}
