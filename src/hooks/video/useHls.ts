/*
 * @Author: linqibin
 * @Date: 2022-06-28 14:34:03
 * @LastEditors: linqibin
 * @LastEditTime: 2022-07-01 14:19:01
 * @Description: hls.js
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import Hls from 'hls.js'

type Config = {
  url?: string
}

export default function useHls({ url }: Config) {
  const ref = useRef<HTMLVideoElement>(null)
  const hls = useRef<Hls | null>(null)
  const waiter = useRef(0)
  const [loading, setLoading] = useState(false)
  const [overtime, setOvertime] = useState(false)

  const onpause = useCallback(() => {
    hls.current?.stopLoad()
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

  const playHls = useCallback(
    (source: string) => {
      const { current: video } = ref
      if (!video) {
        return
      }
      listenEvent()
      if (Hls.isSupported()) {
        if (hls.current) {
          hls.current.destroy()
        }
        hls.current = new Hls()
        console.log(hls.current)
        hls.current.loadSource(source)
        hls.current.attachMedia(video)
        console.log('====')
        hls.current.on(Hls.Events.MANIFEST_PARSED, () => {
          video.play()
        })
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = source
        video.addEventListener('loadedmetadata', () => {
          video.play()
        })
      }
      return video
    },
    [listenEvent],
  )

  // 截图
  const snapshot = useCallback(() => {
    const { current: video } = ref
    if (!video) {
      return
    }
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext('2d')
    ctx?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight)
    const dataurl = canvas.toDataURL('image/png')
    return dataurl
  }, [])

  useEffect(() => {
    if (!url) {
      hls.current?.destroy()
      return
    }
    playHls(url)
  }, [playHls, url])

  useEffect(() => {
    if (overtime && url) {
      console.log('超时重载...')
      playHls(url)
    }
  }, [playHls, overtime, url])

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
    playHls,
    snapshot,
    hls: hls.current,
    Hls,
    loading,
    overtime,
  }
}
