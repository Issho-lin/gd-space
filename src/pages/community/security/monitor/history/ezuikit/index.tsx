/*
 * @Author: linqibin
 * @Date: 2022-03-31 08:30:10
 * @LastEditors: linqibin
 * @LastEditTime: 2023-01-10 14:54:47
 * @Description: 视频播放器
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Control from './control'
import { useAliplayer, useApi } from '@/hooks'
import dayjs from 'dayjs'
import styles from './index.module.less'
import { Icon } from '@/components'

type PropsType = {
  source?: string
  id: string
  height?: string
  beginTime?: string
  endTime?: string
  onOvertime?: (str: string) => void
  visible?: boolean
  scale?: boolean
  devId?: number
}

const VideoPlayer: React.FC<PropsType> = ({
  source,
  id,
  // height,
  beginTime,
  endTime,
  onOvertime,
  visible,
  scale,
  devId,
}) => {
  const contentRef = useRef<HTMLDivElement>(null)
  const fullRef = useRef<any>()

  const [curTime, setCurTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [seekTime, setSeekTime] = useState(0)
  const [status, setStatus] = useState('pause')

  const { useEzuikitRecAreaApi } = useApi('SecurityVideo')
  const { fetchEzuikitHistoryRecArea, recArea } = useEzuikitRecAreaApi()

  useEffect(() => {
    if (!devId || !beginTime || !endTime) {
      return
    }
    fetchEzuikitHistoryRecArea({
      devId,
      beginTime,
      endTime,
    })
  }, [beginTime, devId, endTime, fetchEzuikitHistoryRecArea])

  // 拖拽定点播放
  const onSeeked = useCallback(
    (time) => {
      const str = dayjs(beginTime)
        .add(Math.floor(time) + 1, 'second')
        .format('YYYY-MM-DD HH:mm:ss')
      setSeekTime(time)
      // setCurTime(time)
      onOvertime?.(str)
    },
    [beginTime, onOvertime],
  )

  const onRetry = useCallback(() => {
    onSeeked(seekTime)
  }, [onSeeked, seekTime])

  const { player: Aliplayer } = useAliplayer({
    id,
    source,
    // height,
    onRetry,
  })

  const seekTo = useCallback(
    (time) => {
      setSeekTime(time)
      Aliplayer.current?.seek(time)
    },
    [Aliplayer],
  )

  const currentTime = useMemo(() => {
    return seekTime + curTime
  }, [curTime, seekTime])

  // 倍速
  const onSpeed = useCallback(
    (speed) => {
      Aliplayer.current?.setSpeed(speed)
    },
    [Aliplayer],
  )
  // 声音
  const onVolume = useCallback(
    (volume) => {
      Aliplayer.current?.setVolume(volume)
    },
    [Aliplayer],
  )

  // 快进/快退
  const onFF = useCallback(
    (ff) => {
      if (ff) {
        const seekPoint = currentTime + 15
        console.log(seekPoint)
        onSeeked(seekPoint > duration ? duration : seekPoint)
        // Aliplayer.current?.seek(seekPoint > duration ? duration : seekPoint)
      } else {
        const seekPoint = currentTime - 15
        console.log(seekPoint)
        onSeeked(seekPoint < 0 ? 0 : seekPoint)
        // Aliplayer.current?.seek(seekPoint < 0 ? 0 : seekPoint)
      }
    },
    [currentTime, duration, onSeeked],
  )

  const onPointerMouseUp = useCallback(() => {
    Aliplayer.current?.play()
  }, [Aliplayer])

  const onPointerMouseDown = useCallback(() => {
    Aliplayer.current?.pause()
  }, [Aliplayer])

  const onTimeupdate = useCallback(() => {
    const cur = Aliplayer.current?.getCurrentTime()
    setCurTime(cur || 0)
  }, [Aliplayer])

  const onReady = useCallback(() => {
    let dur = Aliplayer.current?.getDuration()
    if (dur === Infinity) {
      dur = 86399
    }
    setDuration((pre) => {
      if (pre > 0) {
        return pre
      }
      return dur || 0
    })
  }, [Aliplayer])

  const onPlay = useCallback(() => {
    setStatus('play')
  }, [])

  const onPause = useCallback(() => {
    setStatus('pause')
  }, [])

  const handlePlay = useCallback(
    (s) => {
      if (s === 'pause') {
        Aliplayer.current?.play()
      } else {
        Aliplayer.current?.pause()
      }
    },
    [Aliplayer],
  )

  // 双击
  const onDoubleClick = useCallback(() => {
    fullRef.current?.handleClick()
  }, [])

  useEffect(() => {
    if (!source) {
      return
    }
    Aliplayer.current?.on('timeupdate', onTimeupdate)
    Aliplayer.current?.on('ready', onReady)
    Aliplayer.current?.on('play', onPlay)
    Aliplayer.current?.on('pause', onPause)
  }, [Aliplayer, onPause, onPlay, onReady, onTimeupdate, source])

  useEffect(() => {
    setCurTime(0)
    setDuration(0)
    setSeekTime(0)
  }, [beginTime, endTime])

  useEffect(() => {
    if (!visible) {
      setCurTime(0)
      setDuration(0)
      setSeekTime(0)
    }
  }, [visible])

  return (
    <div ref={contentRef} id={`${id}-container`} className={styles['video-container']}>
      <div id={id} className={styles.video} onDoubleClick={onDoubleClick} />
      {status === 'pause' && (
        <div className={styles['big-play-icon']} onClick={() => handlePlay('pause')}>
          <Icon name="play" size={40} color="#ffffff" />
        </div>
      )}
      <Control
        id={`${id}-container`}
        visible={visible}
        onSpeed={onSpeed}
        duration={duration}
        curTime={currentTime}
        onVolume={onVolume}
        seekTo={seekTo}
        onSeeked={onSeeked}
        onPointerMouseDown={onPointerMouseDown}
        onPointerMouseUp={onPointerMouseUp}
        beginTime={beginTime}
        onFF={onFF}
        scale={scale}
        status={status}
        onPlay={handlePlay}
        el={contentRef.current}
        fullRef={fullRef}
        recArea={recArea}
      />
    </div>
  )
}
export default VideoPlayer
