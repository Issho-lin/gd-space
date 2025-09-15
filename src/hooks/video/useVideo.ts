/*
 * @Author: linqibin
 * @Date: 2022-04-06 19:33:14
 * @LastEditors: linqibin
 * @LastEditTime: 2023-10-31 18:07:55
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import Hls from 'hls.js'
import Flv from 'flv.js'

type Config = {
  source: string
  type: 'hls' | 'flv'
}

type InitReturn<T extends Config['type']> = T extends 'hls'
  ? HTMLVideoElement | undefined
  : T extends 'flv'
  ? Flv.Player | undefined
  : null

export default function useVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const hls = useRef<Hls | null>(null)
  const flv = useRef<Flv.Player | null>(null)
  const waiter = useRef(0)
  const [loading, setLoading] = useState(false)
  const [overtime, setOvertime] = useState(false)

  const onpause = useCallback(() => {
    console.log(hls.current)
    hls.current?.stopLoad()
    flv.current?.destroy()
  }, [])

  const onplay = useCallback(() => {
    console.log('play...')
    setLoading(true)
  }, [])

  const onwaiting = useCallback(() => {
    console.log('waiting...')
    setLoading(true)
    if (waiter.current) {
      return
    }
    waiter.current = window.setTimeout(() => {
      console.log('加载超时...')
      setOvertime(true)
      waiter.current = 0
    }, 1000 * 10)
  }, [])

  const onplaying = useCallback(() => {
    console.log('playing...')
    setLoading(false)
    if (waiter.current) {
      clearTimeout(waiter.current)
      waiter.current = 0
    }
    setOvertime(false)
  }, [])

  const listenEvent = useCallback(() => {
    const { current: video } = ref
    if (video) {
      video.addEventListener('pause', onpause)
      video.addEventListener('play', onplay)
      video.addEventListener('playing', onplaying)
      video.addEventListener('waiting', onwaiting)
    }
  }, [onpause, onplay, onplaying, onwaiting])

  const playHls = useCallback((source: string) => {
    const { current: video } = ref
    if (!video) {
      return
    }
    if (Hls.isSupported()) {
      hls.current = new Hls()
      hls.current.loadSource(source)
      hls.current.attachMedia(video)
      hls.current.on(Hls.Events.MANIFEST_PARSED, () => {
        console.log('----')
        video.play()
      })
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = source
      video.addEventListener('loadedmetadata', () => {
        video.play()
      })
    }
    return video
  }, [])

  const playFlv = useCallback((source: string) => {
    const { current: video } = ref
    if (!video) {
      return
    }
    if (Flv.isSupported()) {
      flv.current = Flv.createPlayer({
        type: 'flv',
        url: source,
        isLive: true,
      })
      flv.current.attachMediaElement(video)
      flv.current.load()
      flv.current.play()
      //   flv.current.play()?.catch(err => {
      //     console.log(err)
      //   })
      //   setTimeout(() => {
      //     flv.current?.play()
      //   }, 10000)
      return flv.current
    }
  }, [])
  // 播放
  const init: <T extends Config['type']>(config: { source: string; type: T }) => InitReturn<T> =
    useCallback(
      (config) => {
        listenEvent()
        switch (config.type) {
          case 'hls':
            return playHls(config.source)
          case 'flv':
            return playFlv(config.source)
          default:
            return null as any
        }
      },
      [listenEvent, playFlv, playHls],
    )
  // 截图
  const capture = useCallback(() => {
    const { current: video } = ref
    if (!video) {
      return
    }
    const canvas = document.createElement('canvas')
    canvas.width = video.clientWidth
    canvas.height = video.clientHeight
    const ctx = canvas.getContext('2d')
    ctx?.drawImage(video, 0, 0, video.clientWidth, video.clientHeight)
    const url = canvas.toDataURL('image/png')
    return url
  }, [])

  useEffect(() => {
    return () => {
      const { current: video } = ref
      if (video?.play) {
        video.pause()
        onpause()
      }
    }
  }, [onpause])

  return {
    ref,
    init,
    capture,
    Hls: hls.current,
    Flv: flv.current,
    loading,
    overtime,
  }
}
