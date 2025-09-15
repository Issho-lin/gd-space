/*
 * @Author: linqibin
 * @Date: 2022-06-29 09:01:47
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-04 15:10:50
 * @Description: videojs
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import videojs from 'video.js'
import type Player from 'video.js/dist/types/player'
// import 'videojs-contrib-hls'
import 'videojs-flvjs-es6'
// import type { VideoJsPlayer } from 'video.js'

type Config = {
  id: string
  src?: string
  width?: number
  height?: number
  type?: 'hls' | 'flv'
  isLive?: boolean
  controls?: boolean
  autoplay?: boolean
  fluid?: boolean
  onLiveStreamStop?: () => void
}
export default function useVideojs({
  id,
  src,
  width,
  height,
  type = 'hls',
  isLive = true,
  controls = false,
  autoplay = false,
  fluid = true,
  onLiveStreamStop,
}: Config) {
  const player = useRef<Player | null>(null)

  const waiter = useRef(0)

  const [ready, setReady] = useState(false)
  const [duration, setDuration] = useState(0)
  const [overtime, setOvertime] = useState(false)

  const createElement = useCallback(() => {
    const container = document.getElementById(id)
    if (!container) {
      return
    }
    container.innerHTML = `
      <div data-vjs-player="true" style="background-color: rgb(0, 0, 0); width: ${width}; height: ${height};">
        <video id="${id}-player" muted="muted" class="video-js" data-setup="{}"></video>
      </div>
    `
  }, [height, id, width])

  const option = useMemo(() => {
    return type === 'hls'
      ? {
          html5: {
            vhs: {
              withCredentials: false,
            },
          },
        }
      : {
          techOrder: ['html5', 'flvjs'],
          flvjs: {
            mediaDataSource: {
              isLive,
              cors: true,
              withCredentials: false,
            },
          },
        }
  }, [isLive, type])

  const sourceType = useMemo(() => {
    return type === 'hls' ? 'application/x-mpegURL' : 'video/x-flv'
  }, [type])

  const listen = useCallback(() => {
    console.log(player.current)
    // 获取资源长度完成
    player.current?.on('loadedmetadata', () => {
      console.log('loadedmetadata')
      const dur = player.current?.duration()
      setDuration(dur || 0)
    })
    // 视频源数据加载完成
    player.current?.on('canplaythrough', () => {
      // console.log('canplaythrough')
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
    // 播放时长改变
    player.current?.on('timeupdate', () => {
      console.log('timeupdate')
    })
    player.current?.on('volumechange', () => {
      console.log(player.current?.volume())
    })
    // 等待中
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
    // 播放结束
    player.current?.on('ended', () => {
      console.log('end...')
    })
    player.current?.on('error', () => {
      if (!player.current) {
        return
      }
      // player.current.errorDisplay.contentEl().innerHTML =
      //   '视频资源或网络出了点问题，正在重新加载，请稍候...'

      const error = player.current.error()

      console.log(error)

      if (error?.code === 4) {
        onLiveStreamStop?.()
      }
    })
  }, [onLiveStreamStop])

  const init = useCallback(() => {
    if (!id) {
      return
    }
    player.current?.reset()
    console.log(src)
    if (!src) {
      player.current?.pause()
      player.current?.dispose()
      player.current = null
      setReady(false)
      return
    }
    if (player.current) {
      player.current.src({
        src,
        type: sourceType,
      })
      player.current.load()
      player.current.play()
      return
    }
    createElement()
    player.current = videojs(
      `${id}-player`,
      {
        ...option,
        autoplay,
        controls,
        language: 'zh-CN',
        width,
        height,
        fluid,
        sources: [
          {
            src,
            type: sourceType,
          },
        ],
      },
      () => {
        console.log('ready')
        player.current?.play()
      },
    )
    setReady(true)
  }, [id, src, createElement, option, autoplay, controls, width, height, fluid, sourceType])

  useEffect(() => {
    init()
  }, [init])

  useEffect(() => {
    if (ready) {
      listen()
    }
  }, [listen, ready])

  useEffect(() => {
    if (!overtime) {
      return
    }
    setOvertime(false)
    if (isLive) {
      init()
    } else {
      //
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
    const url = canvas.toDataURL('image/png')
    return url
  }, [id])

  return {
    player: player.current,
    duration,
    overtime,
    snapshot,
  }
}
