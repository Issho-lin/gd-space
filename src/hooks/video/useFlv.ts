/*
 * @Author: linqibin
 * @Date: 2022-04-06 19:33:14
 * @LastEditors: linqibin
 * @LastEditTime: 2023-11-02 11:19:51
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import Flv from 'flv.js'

type Config = {
  source?: string
  isLive?: boolean
  onLiveStreamStop?: () => void
}

export default function useVideo({ source, isLive = true, onLiveStreamStop }: Config) {
  const ref = useRef<HTMLVideoElement>(null)
  const flv = useRef<Flv.Player | null>(null)
  const waiter = useRef(0)
  const [loading, setLoading] = useState(false)
  const [overtime, setOvertime] = useState(false)
  const [duration, setDuration] = useState(0)

  const onPause = useCallback(() => {
    // flv.current?.destroy()
    console.log('pause...')
    setLoading(false)
  }, [])

  const onPlay = useCallback(() => {
    console.log('play...')
    setLoading(true)
  }, [])

  const onWaiting = useCallback(() => {
    console.log('waiting...')
    setLoading(true)
    if (waiter.current) {
      return
    }
    waiter.current = window.setTimeout(() => {
      console.log('加载超时...')
      setOvertime(true)
      waiter.current = 0
    }, 6000 * 10)
  }, [])

  const onPlaying = useCallback(() => {
    console.log('playing...')
    setLoading(false)
    setOvertime(false)
    if (waiter.current) {
      clearTimeout(waiter.current)
      waiter.current = 0
    }
  }, [])

  const onLoadedmetadata = useCallback(() => {
    console.log('loadedmetadata')
    const dur = ref.current?.duration
    setDuration(dur || 0)
  }, [])

  const onTimeupdate = useCallback(() => {
    console.log('timeupdate')
    setLoading(false)
  }, [])

  const onVolumechange = useCallback(() => {
    console.log(ref.current?.volume)
  }, [])

  const onEnded = useCallback(() => {
    console.log('end...')
  }, [])

  const onError = useCallback(() => {
    console.log(ref.current?.error)
    if (ref.current?.error?.code === 4) {
      onLiveStreamStop?.()
    }
  }, [onLiveStreamStop])

  const listenEvent = useCallback(() => {
    const { current: video } = ref
    if (video) {
      video.addEventListener('pause', onPause)
      video.addEventListener('play', onPlay)
      video.addEventListener('playing', onPlaying)
      video.addEventListener('waiting', onWaiting)
      video.addEventListener('loadedmetadata', onLoadedmetadata)
      video.addEventListener('timeupdate', onTimeupdate)
      video.addEventListener('volumechange', onVolumechange)
      video.addEventListener('ended', onEnded)
      video.addEventListener('error', onError)
    }
  }, [
    onEnded,
    onError,
    onLoadedmetadata,
    onPause,
    onPlay,
    onPlaying,
    onTimeupdate,
    onVolumechange,
    onWaiting,
  ])

  const playFlv = useCallback(() => {
    const { current: video } = ref
    if (!video) {
      return
    }
    if (!source) {
      flv.current?.pause()
      flv.current?.destroy()
      flv.current = null
      return
    }
    console.log(source)
    if (flv.current) {
      flv.current.unload()
      //   @ts-ignore
      if (flv.current._mediaDataSource?.url) {
        console.log(flv.current)
        //   @ts-ignore
        flv.current._mediaDataSource.url = source
      } else {
        video.src = source
      }
      flv.current.load()
      flv.current.play()
      return
    }
    console.log('Flv.createPlayer')
    flv.current = Flv.createPlayer({
      type: 'flv',
      url: source,
      isLive,
    })
    flv.current.attachMediaElement(video)
    flv.current.load()
    flv.current.play()
    return flv.current
  }, [isLive, source])
  // 播放
  const init = useCallback(() => {
    listenEvent()
    playFlv()
  }, [listenEvent, playFlv])
  // 截图
  const snapshot = useCallback(() => {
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
    init()
  }, [init])

  useEffect(() => {
    if (overtime) {
      init()
    }
  }, [init, overtime])

  useEffect(() => {
    return () => {
      const { current: video } = ref
      if (video?.play) {
        video.pause()
        onPause()
      }
    }
  }, [onPause])

  return {
    ref,
    init,
    snapshot,
    player: ref.current,
    flv: flv.current,
    loading,
    overtime,
    duration,
  }
}
