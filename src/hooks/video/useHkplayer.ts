/*
 * @Author: linqibin
 * @Date: 2024-03-27 11:18:58
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-11 15:54:30
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { getURLParameters } from '@/utils/urls'
import dayjs from 'dayjs'
import { useCallback, useEffect, useRef } from 'react'

type PlayerConfig = {
  id: string
  url?: string
  width?: string
  height?: string
  volume?: number
  autoplay?: boolean
  isLive?: boolean
}

export default function useHkplayer({ id, autoplay, url, isLive }: PlayerConfig) {
  const player = useRef<any>(null)

  const events = useRef<Record<string, any>>({})

  const timer = useRef(0)
  const sec = useRef(0)
  const duration = useRef(0)
  const speed = useRef(1)

  // const mode = useMemo(() => {
  //   const MSE_IS_SUPPORT = !!window.MediaSource
  //   return MSE_IS_SUPPORT ? 0 : 1
  // }, [])
  const mode = 1

  const addEvents = useCallback((key: string, fn: (params: any) => void) => {
    events.current[key] = fn
    console.log(events.current, key)
  }, [])

  const setTimer = useCallback(() => {
    if (timer.current) {
      clearInterval(timer.current)
    }
    const second = speed.current > 0 ? 1000 / speed.current : -speed.current * 1000
    console.log(second, speed.current)
    timer.current = window.setInterval(() => {
      sec.current++
      events.current.timeupdate?.(sec.current)
    }, second)
  }, [])

  const clearTimer = useCallback(() => {
    if (timer.current) {
      clearInterval(timer.current)
      timer.current = 0
    }
  }, [])

  const resume = useCallback(() => {
    if (!player.current) return
    player.current.JS_Resume(0).then(
      () => {
        console.info('JS_Resume success')
        events.current.play?.()
        setTimer()
        // do you want...
      },
      (err) => {
        console.info('JS_Resume failed', err)
        // do you want...
      },
    )
  }, [setTimer])

  const pause = useCallback(() => {
    if (!player.current) return
    player.current.JS_Pause(0).then(
      () => {
        console.info('JS_Pause success')
        events.current.pause?.()
        clearTimer()
        // do you want...
      },
      (err) => {
        console.info('JS_Pause failed', err)
        // do you want...
      },
    )
  }, [clearTimer])

  const stop = useCallback(() => {
    if (!player.current) return
    player.current.JS_Stop(0).then(
      () => {
        console.info('JS_Stop success')
        events.current.stop?.()
        clearTimer()
        // do you want...
      },
      (err) => {
        console.info('JS_Stop failed', err)
        // do you want...
      },
    )
  }, [clearTimer])

  const getDuration = useCallback(() => {
    return duration.current
  }, [])

  const setVolume = useCallback((volume: number) => {
    if (!player.current) return
    if (volume === 0) {
      player.current.JS_CloseSound(0)
    } else {
      player.current.JS_OpenSound(0).then(() => {
        console.log(volume)
        player.current.JS_SetVolume(0, volume)
      })
    }
  }, [])

  const fast = useCallback(() => {
    if (!player.current) return
    player.current.JS_Fast(0).then(() => {
      if (speed.current >= 4) {
        return
      }
      if (speed.current === -2) {
        speed.current *= -0.5
      } else if (speed.current > -2) {
        speed.current *= 2
      } else {
        speed.current *= 0.5
      }
      setTimer()
    })
  }, [setTimer])

  const slow = useCallback(() => {
    if (!player.current) return
    player.current.JS_Slow(0).then(() => {
      if (speed.current <= -4) {
        return
      }
      if (speed.current === 1) {
        speed.current *= -2
      } else if (speed.current < 1) {
        speed.current *= 2
      } else {
        speed.current *= 0.5
      }
      setTimer()
    })
  }, [setTimer])

  const playback = useCallback(
    (playURL: string) => {
      let { beginTime, endTime } = getURLParameters(playURL.split('?')[1])
      const dur =
        new Date(dayjs(endTime).format('YYYY-MM-DD HH:mm:ss')).getTime() -
        new Date(dayjs(beginTime).format('YYYY-MM-DD HH:mm:ss')).getTime()

      beginTime = dayjs(beginTime).format('YYYY-MM-DDTHH:mm:ss') + 'Z'
      endTime = dayjs(endTime).format('YYYY-MM-DDTHH:mm:ss') + 'Z'
      console.log(playURL, beginTime, endTime)

      player.current.JS_Play(playURL, { playURL, mode }, 0, beginTime, endTime).then(() => {
        console.log('playbackStart success')
        duration.current = dur / 1000
        events.current.ready?.()
        events.current.play?.()
        speed.current = 1
        setTimer()
      })
    },
    [setTimer],
  )

  const playreal = useCallback((playURL: string) => {
    player.current.JS_Play(playURL, { playURL, mode }, 0).then(
      () => {
        console.log('realplay success')
        events.current.ready?.()
        events.current.play?.()
      },
      (e) => {
        console.error(e)
      },
    )
  }, [])

  const initEvent = useCallback(() => {
    if (!player.current) return
    player.current.on = addEvents
    player.current.resume = resume
    player.current.pause = pause
    player.current.stop = stop
    player.current.getDuration = getDuration
    player.current.setVolume = setVolume
    player.current.fast = fast
    player.current.slow = slow
    player.current.playback = playback
    player.current.playreal = playreal
  }, [addEvents, fast, getDuration, pause, playback, playreal, resume, setVolume, slow, stop])

  const listenEvent = useCallback(() => {
    if (!player.current) return
    player.current.JS_SetWindowControlCallback({
      firstFrameDisplay: () => {
        console.log('firstFrameDisplay')
        sec.current = 0
      },
      StreamEnd: () => {
        console.log(123)
        clearTimer()
      },
      InterruptStream: (_: number, interruptTime: number) => {
        console.log(interruptTime)
        clearTimer()
      },
    })
  }, [clearTimer])

  const snapshot = useCallback(() => {
    return new Promise<string>((resolve) => {
      player.current.JS_CapturePicture(0, 'img', 'JPEG', (imageData: string) => {
        console.info('JS_CapturePicture success', imageData)
        resolve(imageData)
      })
    })
  }, [])

  useEffect(() => {
    if (player.current) {
      return
    }
    player.current = new window.JSPlugin({
      szId: id,
      szBasePath: '/hk',
      bSupporDoubleClickFull: true,
      iMaxSplit: 4,
      iCurrentSplit: 1,
    })

    initEvent()
    listenEvent()
  }, [id, initEvent, listenEvent])

  useEffect(() => {
    if (!player.current) return
    if (autoplay && url) {
      if (!isLive) {
        playback(url)
      } else {
        playreal(url)
      }
    }
  }, [autoplay, isLive, playback, playreal, url])

  useEffect(() => {
    if (player.current && !url) {
      player.current.JS_Stop().then(() => {
        console.log('playStop')
        events.current.stop?.()
      })
    }
  }, [url])

  const onResize = useCallback(() => {
    if (player.current) {
      console.log('hk resize...')
      player.current.JS_Resize()
    }
  }, [])

  useEffect(() => {
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
    }
  }, [onResize])

  // useEffect(() => {
  //   window.hkEvent?.on('hk-resize', onResize)
  // }, [onResize])

  return {
    player,
    snapshot,
  }
}
