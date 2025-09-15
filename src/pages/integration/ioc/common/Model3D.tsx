/*
 * @Author: linqibin
 * @Date: 2024-09-20 11:27:02
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-20 11:31:01
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useEffect, useRef } from 'react'

const Model3D: React.FC<{
  onLoaded?: () => void
  url: string
}> = ({ onLoaded, url }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null)

  const onLoad = useCallback(
    (e) => {
      if (e.data === '3DWindow:loaded') {
        console.log(e.data, '-------------------')
        onLoaded?.()
      }
    },
    [onLoaded],
  )

  useEffect(() => {
    window.addEventListener('message', onLoad)

    return () => {
      window.removeEventListener('message', onLoad)
    }
  }, [onLoad])
  return (
    <iframe
      ref={iframeRef}
      // src="/3DWEB/HangZhouLinCaoYuan/index.html"
      src={url}
      style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
      frameBorder="0"
      scrolling="false"
      allowFullScreen={true}
    />
  )
}

export default Model3D
