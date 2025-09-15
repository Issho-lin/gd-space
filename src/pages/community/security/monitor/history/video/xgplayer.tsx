import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Control from './control'
import { useXgplayer } from '@/hooks'
import dayjs from 'dayjs'
import styles from './index.module.less'
import { Icon } from '@/components'
import { Events } from 'xgplayer'

type PropsType = {
  source?: string
  id: string
  height?: string
  beginTime?: string
  endTime?: string
  onOvertime?: (str: string) => void
  visible?: boolean
  scale?: boolean
  deviceName?: string
}

const Xgplayer: React.FC<PropsType> = ({
  source,
  id,
  // height,
  beginTime,
  endTime,
  onOvertime,
  visible,
  scale,
}) => {
  const contentRef = useRef<HTMLDivElement>(null)
  const fullRef = useRef<any>()

  const [curTime, setCurTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [seekTime, setSeekTime] = useState(0)
  const [status, setStatus] = useState('play')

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

  const { player } = useXgplayer({
    id,
    url: source,
    type: 'hls',
    autoplay: true,
    isLive: true,
    // height,
    // onRetry: onSeeked,
  })

  const currentTime = useMemo(() => {
    return seekTime + curTime
  }, [curTime, seekTime])

  // 倍速
  const onSpeed = useCallback(
    (speed) => {
      //   player?.setSpeed(speed)
      if (player) player.playbackRate = speed
    },
    [player],
  )
  // 声音
  const onVolume = useCallback(
    (volume) => {
      //   player.current?.setVolume(volume)
      if (player) player.volume = volume
    },
    [player],
  )

  // 快进/快退
  const onFF = useCallback(
    (ff) => {
      if (ff) {
        const seekPoint = currentTime + 15
        console.log(seekPoint)
        onSeeked(seekPoint > duration ? duration : seekPoint)
        // player.current?.seek(seekPoint > duration ? duration : seekPoint)
      } else {
        const seekPoint = currentTime - 15
        console.log(seekPoint)
        onSeeked(seekPoint < 0 ? 0 : seekPoint)
        // player.current?.seek(seekPoint < 0 ? 0 : seekPoint)
      }
    },
    [currentTime, duration, onSeeked],
  )

  const onPointerMouseUp = useCallback(() => {
    player?.play()
  }, [player])

  const onPointerMouseDown = useCallback(() => {
    player?.pause()
  }, [player])

  const onTimeupdate = useCallback(() => {
    const cur = player?.currentTime
    setCurTime(cur || 0)
  }, [player])

  const onReady = useCallback(() => {
    let dur = player?.duration
    if (dur === Infinity) {
      dur = 86399
    }
    setDuration((pre) => {
      if (pre > 0) {
        return pre
      }
      return dur || 0
    })
  }, [player])

  const onPlay = useCallback(() => {
    setStatus('play')
  }, [])

  const onPause = useCallback(() => {
    setStatus('pause')
  }, [])

  const handlePlay = useCallback(
    (s) => {
      if (s === 'pause') {
        player?.play()
      } else {
        player?.pause()
      }
    },
    [player],
  )

  // 双击
  const onDoubleClick = useCallback(() => {
    fullRef.current?.handleClick()
  }, [])

  useEffect(() => {
    if (!source) {
      return
    }
    player?.on(Events.TIME_UPDATE, onTimeupdate)
    player?.on(Events.READY, onReady)
    player?.on(Events.PLAY, onPlay)
    player?.on(Events.PAUSE, onPause)
  }, [player, onPause, onPlay, onReady, onTimeupdate, source])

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
      {visible && (
        <Control
          id={`${id}-container`}
          visible={visible}
          onSpeed={onSpeed}
          duration={duration}
          curTime={currentTime}
          onVolume={onVolume}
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
        />
      )}
    </div>
  )
}
export default Xgplayer
