/*
 * @Author: linqibin
 * @Date: 2022-04-11 09:58:54
 * @LastEditors: linqibin
 * @LastEditTime: 2023-11-01 17:39:15
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useRef, useState } from 'react'

type PlayerConfig = {
  id: string
  source?: string
  width?: string
  height?: string
  autoplay?: boolean
  isLive?: boolean
  rePlay?: boolean
  playsinline?: boolean
  preload?: boolean
  controlBarVisibility?: string
  useH5Prism?: boolean
  skinLayout?: boolean | string[]
  onLiveStreamStop?: () => void
  onRetry?: (time: number) => void
}

enum PlayerEventType {
  'init',
  'ready',
  'loading',
  'play',
  'pause',
  'playing',
  'timeupdate',
  'waiting',
  'error',
  'ended',
  'snapshoted',
  'liveStreamStop',
}

export type PlayerType = {
  play: () => void
  pause: () => void
  replay: () => void
  seek: (sec: number) => void
  getCurrentTime: () => number
  getDuration: () => number
  getVolume: () => number
  setVolume: (volumn: number) => void
  loadByUrl: (url: string) => void
  setSpeed: (speed: number) => void
  setSanpshotProperties: (width: number, height: number, rate: number) => void
  fullscreenService: {
    requestFullScreen: () => void
    cancelFullScreen: () => void
    getIsFullScreen: () => void
  }
  getStatus: () => keyof typeof PlayerEventType
  setRotate: (rotate: number) => void
  getRotate: () => number
  setImage: (img: 'horizon' | 'vertical') => void
  dispose: () => void
  setCover: (url: string) => void
  on: (event: keyof typeof PlayerEventType, cb?: (param: any) => void) => void
  mute: () => void
  width: string
  height: string
  videoWidth: string
  videoHeight: string
  tag: HTMLVideoElement
}

export default function useAliplayer({
  id,
  source,
  width = '100%',
  height,
  autoplay = true,
  isLive = false,
  rePlay = false,
  playsinline = true,
  preload = true,
  controlBarVisibility = 'never',
  useH5Prism = true,
  onLiveStreamStop,
  onRetry,
}: //   skinLayout = [],
PlayerConfig) {
  const player = useRef<PlayerType | null>(null)
  const waiter = useRef(0)
  const [duration, setDuration] = useState(0)
  const [overtime, setOvertime] = useState(false)
  const [ready, setReady] = useState(false)

  const listenEvent = useCallback(() => {
    //  资源加载完毕
    player.current?.on('ready', () => {
      const dur = player.current?.getDuration()
      setDuration(dur || 0)
    })
    // 播放结束
    player.current?.on('ended', () => {
      console.log('end...')
    })
    // 缓冲
    player.current?.on('waiting', () => {
      console.log('waiting...')
      if (waiter.current) {
        return
      }
      waiter.current = window.setTimeout(() => {
        console.log('加载超时，正在尝试重新加载...')
        setOvertime(true)
        waiter.current = 0
      }, 1000 * 10)
    })
    // 播放中
    player.current?.on('playing', () => {
      console.log('playing...')
      if (waiter.current) {
        clearTimeout(waiter.current)
        waiter.current = 0
      }
      setOvertime(false)
    })
    // 直播流中断
    player.current?.on('liveStreamStop', () => {
      onLiveStreamStop?.()
      console.log('获取新的直播流地址...')
    })
    // 错误
    player.current?.on('error', (e) => {
      console.log(e)
      const retryButton = document.querySelector(`#${id} .prism-button-retry`) as HTMLDivElement
      if (!retryButton) {
        return
      }
      const panel = document.querySelector(`#${id} .prism-error-operation`)
      if (!panel) {
        return
      }
      const cloneButton = retryButton.cloneNode(true) as HTMLDivElement
      panel.removeChild(retryButton)
      panel.appendChild(cloneButton)
      cloneButton.onclick = () => {
        console.log('retry')
        if (!player.current) {
          return
        }
        onRetry?.(player.current.getCurrentTime())
      }
    })
  }, [id, onLiveStreamStop, onRetry])
  // 初始化播放器
  const init = useCallback(() => {
    // console.log(id, source)
    if (!source) {
      player.current?.pause()
      player.current?.dispose()
      player.current = null
      setReady(false)
      return
    }
    if (waiter.current) {
      clearTimeout(waiter.current)
      waiter.current = 0
    }
    setOvertime(false)
    if (player.current) {
      player.current.loadByUrl(source)
      return
    }
    // @ts-ignore
    player.current = new window.Aliplayer({
      id,
      source,
      width,
      height,
      autoplay,
      isLive,
      rePlay,
      playsinline,
      preload,
      controlBarVisibility,
      useH5Prism,
      extraInfo: {
        crossOrigin: 'anonymous',
      },
      //   skinLayout,
    })
    setReady(true)
  }, [
    autoplay,
    controlBarVisibility,
    height,
    id,
    isLive,
    playsinline,
    preload,
    rePlay,
    source,
    useH5Prism,
    width,
  ])
  // 截图
  const snapshot = useCallback(() => {
    const video = player.current?.tag
    if (!video) {
      return
    }
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext('2d')
    ctx?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight)
    const url = canvas.toDataURL('image/png')
    return url
  }, [])

  useEffect(() => {
    init()
  }, [init])

  useEffect(() => {
    if (ready) {
      listenEvent()
    }
  }, [listenEvent, ready])

  useEffect(() => {
    if (!overtime) {
      return
    }
    if (isLive) {
      // 直播超时重载
      init()
    } else {
      // 录播超时重载
    }
  }, [init, isLive, overtime])

  useEffect(() => {
    return () => {
      if (waiter.current) {
        clearTimeout(waiter.current)
        waiter.current = 0
      }
      player.current?.dispose()
      player.current = null
    }
  }, [])

  return {
    player,
    duration,
    snapshot,
    overtime,
  }
}
