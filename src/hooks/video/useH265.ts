/*
 * @Author: linqibin
 * @Date: 2023-12-20 14:44:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-13 15:42:40
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

interface IConfig {
  id: string
  src?: string
  width?: number
  height?: number
}

const token =
  'base64:QXV0aG9yOmNoYW5neWFubG9uZ3xudW1iZXJ3b2xmLEdpdGh1YjpodHRwczovL2dpdGh1Yi5jb20vbnVtYmVyd29sZixFbWFpbDpwb3JzY2hlZ3QyM0Bmb3htYWlsLmNvbSxRUTo1MzEzNjU4NzIsSG9tZVBhZ2U6aHR0cDovL3h2aWRlby52aWRlbyxEaXNjb3JkOm51bWJlcndvbGYjODY5NCx3ZWNoYXI6bnVtYmVyd29sZjExLEJlaWppbmcsV29ya0luOkJhaWR1'

export default function useH265({ id, src, width, height }: IConfig) {
  const player = useRef<any>(null)
  const mediaInfo = useRef<any>(null)
  const [loading, setLoading] = useState(false)

  const listen = useCallback(() => {
    if (!player.current) return

    player.current.onSeekStart = (pts: string) => {
      console.log('onSeekStart--', pts)
      setLoading(true)
    }

    player.current.onSeekFinish = () => {
      console.log('onSeekFinish')
    }

    player.current.onPlayFinish = () => {
      console.log('onPlayFinish')
    }

    player.current.onRender = () => {
      console.log('onRender')
    }

    player.current.onOpenFullScreen = () => {
      console.log('onOpenFullScreen')
    }

    player.current.onCloseFullScreen = () => {
      console.log('onCloseFullScreen')
    }

    player.current.onLoadCache = () => {
      console.log('onLoadCache')
    }

    player.current.onLoadCacheFinshed = () => {
      console.log('onLoadCacheFinshed')
    }

    player.current.onReadyShowDone = () => {
      console.log('onReadyShowDone')
      if (!player.current.isPlaying()) {
        player.current.play()
      }
    }

    player.current.onLoadFinish = () => {
      console.log('onLoadFinish')
      setLoading(true)
      player.current.setVoice(1.0)
      mediaInfo.current = player.current.mediaInfo()
      console.log('onLoadFinish mediaInfo===========>', mediaInfo.current)
      /*
        meta:
            isHEVC: true
            durationMs: 144400
            fps: 25
            sampleRate: 44100
            size: {
                width: 864,
                height: 480
            },
            audioNone : false
        videoType: "vod"
      */
      let codecName = 'h265'
      if (mediaInfo.current.meta.isHEVC === false) {
        console.log('onLoadFinish is Not HEVC/H.265')
        codecName = 'h264'
      } else {
        console.log('onLoadFinish is HEVC/H.265')
      }

      console.log('onLoadFinish media Codec:' + codecName)
      console.log('onLoadFinish media FPS:' + mediaInfo.current.meta.fps)
      console.log(
        'onLoadFinish media size:' +
          mediaInfo.current.meta.size.width +
          'x' +
          mediaInfo.current.meta.size.height,
      )

      if (mediaInfo.current.meta.audioNone) {
        console.log('onLoadFinish media no Audio')
      } else {
        console.log('onLoadFinish media sampleRate:" + mediaInfo.meta.sampleRate')
      }

      if (mediaInfo.current.videoType === 'vod') {
        console.log('onLoadFinish media is VOD')
        console.log(
          'onLoadFinish media dur:' + Math.ceil(mediaInfo.current.meta.durationMs) / 1000.0,
        )
      } else {
        console.log('onLoadFinish media is LIVE')
      }
    }

    player.current.onCacheProcess = (cpts: string) => {
      console.log(cpts)
    }

    player.current.onPlayTime = (videoPTS: string) => {
      setLoading(false)
      console.log('onPlayTime:' + videoPTS)
      if (mediaInfo.current.videoType === 'vod') {
        // console.log('onPlayTime:' + videoPTS)
      } else {
        // LIVE
      }
    }
  }, [])

  const config = useMemo(() => {
    return {
      player: id,
      width,
      height,
      token,
      extInfo: {
        probeSize: 8192,
        ignoreAudio: 0,
        coreProbePart: 0.1,
        autoPlay: false,
        cacheLength: 50,
        rawFps: 24,
      },
    }
  }, [height, id, width])

  const clear = useCallback(() => {
    setLoading(true)
    // @ts-ignore
    window.STATICE_MEM_playerCount = -1
    // @ts-ignore
    window.STATICE_MEM_playerIndexPtr = 0
  }, [])

  useEffect(() => {
    if (!id) return

    if (player.current) {
      player.current.pause()
      player.current.release()
    }

    if (!src) {
      player.current = null
      return
    }
    // const el = document.getElementById(id)
    clear()
    // @ts-ignore
    player.current = window.new265webjs(src, config)

    listen()

    console.log(player.current)

    player.current.do()
  }, [clear, config, id, listen, src])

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

  return {
    player: player.current,
    loading,
    snapshot,
  }
}
