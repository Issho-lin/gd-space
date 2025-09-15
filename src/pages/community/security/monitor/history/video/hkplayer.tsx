import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Control from './control'
import { useHkplayer } from '@/hooks'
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
  deviceName?: string
}

const Hkplayer: React.FC<PropsType> = ({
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

  const { player } = useHkplayer({
    id,
    url: source,
    autoplay: true,
    isLive: false,
  })

  const currentTime = useMemo(() => {
    return seekTime + curTime
  }, [curTime, seekTime])

  const [speed, setSpeed] = useState(1)
  // 倍速
  const onSpeed = useCallback(
    (s, m) => {
      setSpeed(s)
      if (m > 0) {
        player.current?.fast()
      } else {
        player.current?.slow()
      }
    },
    [player],
  )
  // 声音
  const onVolume = useCallback(
    (volume) => {
      console.log('volume', volume, player.current)
      player.current?.setVolume(Math.floor(volume * 100))
    },
    [player],
  )

  // 快进/快退
  //   const onFF = useCallback(
  //     (ff) => {
  //       if (ff) {
  //         const seekPoint = currentTime + 15
  //         console.log(seekPoint)
  //         onSeeked(seekPoint > duration ? duration : seekPoint)
  //         // player.current?.seek(seekPoint > duration ? duration : seekPoint)
  //       } else {
  //         const seekPoint = currentTime - 15
  //         console.log(seekPoint)
  //         onSeeked(seekPoint < 0 ? 0 : seekPoint)
  //         // player.current?.seek(seekPoint < 0 ? 0 : seekPoint)
  //       }
  //     },
  //     [currentTime, duration, onSeeked],
  //   )

  const onPointerMouseUp = useCallback(() => {
    player.current?.resume()
  }, [player])

  const onPointerMouseDown = useCallback(() => {
    player.current?.pause()
  }, [player])

  const onTimeupdate = useCallback((cur: number) => {
    // console.log(cur)
    setCurTime(cur || 0)
  }, [])

  const onReady = useCallback(() => {
    let dur = player.current?.getDuration()
    console.log(dur)
    setSpeed(1)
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
    console.log('playing...')
  }, [])

  const onPause = useCallback(() => {
    setStatus('pause')
  }, [])

  const handlePlay = useCallback(
    (s) => {
      if (s === 'pause') {
        player.current?.resume()
      } else {
        player.current?.pause()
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
    player.current?.on('timeupdate', onTimeupdate)
    player.current?.on('ready', onReady)
    player.current?.on('play', onPlay)
    player.current?.on('pause', onPause)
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
          scale={scale}
          status={status}
          onPlay={handlePlay}
          el={contentRef.current}
          fullRef={fullRef}
          speedMode={2}
          speed={speed}
        />
      )}
    </div>
  )
}
export default Hkplayer
