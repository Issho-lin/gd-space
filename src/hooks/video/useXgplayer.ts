/*
 * @Author: linqibin
 * @Date: 2023-12-26 15:50:38
 * @LastEditors: linqibin
 * @LastEditTime: 2025-01-16 10:06:08
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useRef } from 'react'
import Player, { Events } from 'xgplayer'
import FlvPlugin from 'xgplayer-flv'
import HlsPlugin from 'xgplayer-hls'
import 'xgplayer/dist/index.min.css'

type PlayerConfig = {
  id: string
  url?: string
  width?: string
  height?: string
  volume?: number
  autoplay?: boolean
  isLive?: boolean
  controls?: boolean
  type: 'hls' | 'flv' | 'mp4'
  closeVideoClick?: boolean
  closeVideoDblclick?: boolean
  onTokenRefresh?: VoidFunction
  onRetry?: VoidFunction
}

export default function useXgplayer({
  id,
  url,
  isLive,
  type,
  autoplay,
  volume,
  controls = false,
  width = '100%',
  height = '100%',
  closeVideoClick = false,
  closeVideoDblclick = true,
  onTokenRefresh,
  onRetry,
}: PlayerConfig) {
  const player = useRef<Player | null>(null)
  const waiter = useRef(0)

  const listenEvent = useCallback(() => {
    if (!player.current) {
      return
    }
    player.current.on(Events.LOAD_START, () => {
      console.log('视频内容开始加载...')
      if (waiter.current) {
        return
      }
      waiter.current = window.setTimeout(() => {
        console.log('加载超时，正在尝试重新加载...')
        onRetry?.()
        waiter.current = 0
      }, 1000 * 10)
    })

    player.current.on(Events.LOADED_DATA, () => {
      console.log('视频起播数据加载完成...')
    })

    player.current.on(Events.PLAY, () => {
      console.log('开始播放...')
    })

    player.current.on(Events.PAUSE, () => {
      console.log('暂停...')
    })

    player.current.on(Events.ENDED, () => {
      console.log('结束...')
    })

    player.current.on(Events.ERROR, (err) => {
      console.log(err)
      if (err.httpCode === 401) {
        onTokenRefresh?.()
      }
    })

    player.current.on(Events.PLAYING, () => {
      console.log('恢复播放...')
      if (waiter.current) {
        clearTimeout(waiter.current)
        waiter.current = 0
      }
    })

    player.current.on(Events.SEEKING, () => {
      console.log('seek播放...')
    })

    player.current.on(Events.SEEKED, () => {
      console.log('seek完成')
    })

    player.current.on(Events.TIME_UPDATE, () => {
      // console.log(player.current?.currentTime)
    })

    player.current.on(Events.WAITING, () => {
      console.log('等待加载数据...')
    })

    player.current.on(Events.CANPLAY, () => {
      console.log('视频缓冲足够数据，可以播放...')
    })

    player.current.on(Events.CANPLAY_THROUGH, () => {
      console.log('视频可以流畅播放...')
    })

    player.current.on(Events.DURATION_CHANGE, () => {
      console.log('视频时长发生变化...', player.current?.duration)
    })

    player.current.on(Events.VOLUME_CHANGE, () => {
      console.log(player.current?.volume ? '音量已打开...' : '音量已关闭...')
    })

    player.current.on(Events.RATE_CHANGE, () => {
      console.log('播放速率发生变化...', player.current?.playbackRate)
    })

    player.current.on(Events.USER_ACTION, (e) => {
      console.log('user action...', e)
    })
  }, [onRetry, onTokenRefresh])

  const plugins = useMemo(() => {
    return type === 'hls' ? [HlsPlugin] : type === 'flv' ? [FlvPlugin] : []
  }, [type])

  const init = useCallback(() => {
    player.current = new Player({
      id,
      url,
      width,
      height,
      isLive,
      autoplay,
      controls,
      closeVideoClick,
      closeVideoDblclick,
      plugins,
      volume,
      autoplayMuted: true,
    })

    listenEvent()
  }, [
    autoplay,
    closeVideoClick,
    closeVideoDblclick,
    controls,
    height,
    id,
    isLive,
    listenEvent,
    plugins,
    url,
    volume,
    width,
  ])

  useEffect(() => {
    console.log(id)
    if (!url) {
      console.log('暂停并销毁...')
      player.current?.pause()
      player.current?.destroy()
      player.current = null
      return
    }
    console.log(player.current)

    if (player.current) {
      // 直接修改url
      // player.current.switchURL(url)
      player.current.resetState()
      player.current.setConfig({ url, plugins })
      player.current.reload()
      player.current.play()
      return
    }
    init()
  }, [id, init, plugins, url])

  // 截图
  const snapshot = useCallback(() => {
    const video = document.querySelector(`#${id} video`) as HTMLVideoElement
    if (!video) {
      return
    }
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext('2d')
    ctx?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight)
    const data = canvas.toDataURL('image/png')
    return data
  }, [id])

  useEffect(() => {
    return () => {
      console.log('卸载...')
      player.current?.pause()
      player.current?.destroy()
      player.current = null
    }
  }, [])

  const startTalk = useCallback(() => {
    //
  }, [])

  const stopTalk = useCallback(() => {
    //
  }, [])

  return {
    player: player.current,
    snapshot,
    startTalk,
    stopTalk,
    init,
  }
}
