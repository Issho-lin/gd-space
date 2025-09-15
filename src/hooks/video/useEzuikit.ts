/*
 * @Author: linqibin
 * @Date: 2024-12-11 14:52:54
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-02 09:22:25
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
// import EZUIKit from 'ezuikit-js'
import { useCallback, useEffect, useRef } from 'react'

type PlayerConfig = {
  id: string
  url?: string
  width?: string | number
  height?: string | number
  accessToken?: string
  autoplay?: boolean
}

export default function useEzuikit({ id, url, accessToken, width, height }: PlayerConfig) {
  const player = useRef<any>(null)

  const destroy = useCallback(() => {
    try {
      player.current?.closeSound()
      player.current?.stopTalk()
      // window.usingMic = false
      player.current?.stop().then(() => {
        player.current.destroy()
        player.current = null
        const dom = document.getElementById(id)
        if (dom) {
          dom.style.background = 'unset'
          dom.innerHTML = ''
        }
      })
    } catch (error) {
      console.log(error)
    }
  }, [id])

  useEffect(() => {
    if (!url || !accessToken) {
      destroy()
      return
    }
    if (player.current) {
      player.current.stop().then(() => {
        player.current.play(url)
      })
      return
    }
    // @ts-ignore
    player.current = new EZUIKit.EZUIKitPlayer({
      id,
      accessToken,
      url,
      width,
      height,
      audio: 0,
      // @ts-ignore
      useHardDev: true,
      // template: 'standard',
      plugin: ['talk'],
      download: false,
    })
    // console.log(player.current)
    // if (autoplay) {
    //   player.current.play()
    // }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accessToken, id, url])

  const snapshot = useCallback(async () => {
    const res = await player.current.capturePicture()
    if (res.code === 0) {
      return res.data?.base64
    }
    return ''
  }, [])

  useEffect(() => {
    return () => {
      destroy()
    }
  }, [destroy])

  // useEffect(() => {
  //   window.ezuikitEmitter.on('talk', (_id: string) => {
  //     if (_id !== id) {
  //       try {
  //         player.current?.closeSound()
  //         player.current?.stopTalk()
  //       } catch (error) {

  //       }
  //     }
  //   })
  //   window.ezuikitEmitter.on('sound', (_id: string) => {
  //     if (_id !== id) {
  //       try {
  //         player.current?.closeSound()
  //       } catch (error) {

  //       }
  //     }
  //   })
  // }, [id])

  return {
    player,
    snapshot,
  }
}
