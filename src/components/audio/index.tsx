/*
 * @Author: linqibin
 * @Date: 2023-02-23 09:23:38
 * @LastEditors: linqibin
 * @LastEditTime: 2023-02-23 10:47:20
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon } from '@/components'
import { formatSeconds } from '@/utils/format'
import { useCallback, useEffect, useRef, useState } from 'react'
import Progress from './progress'
import Volume from './volume'
import styles from './index.module.less'

interface IP {
  src: string
  visible?: boolean
  autoplay?: boolean
}

const AudioPlayer: React.FC<IP> = ({ src, visible, autoplay }) => {
  const audioRef = useRef<HTMLAudioElement>(null)

  const [isPlay, setIsPlay] = useState(false)
  const [curTime, setCurTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const onPlay = useCallback(() => {
    const { current: player } = audioRef
    if (!player) {
      return
    }
    if (player.paused) {
      player.play()
    } else {
      player.pause()
    }
  }, [])

  const onVolume = useCallback((v) => {
    const { current: player } = audioRef
    if (!player) {
      return
    }
    player.volume = v
  }, [])

  useEffect(() => {
    const { current: player } = audioRef
    if (!player) {
      return
    }
    player.oncanplay = () => {
      console.log('canplay...', player.duration)
      setDuration(player.duration)
    }
    player.onpause = () => {
      console.log('pause...')
      setIsPlay(false)
    }
    player.onplay = () => {
      console.log('play...')
      setIsPlay(true)
    }
    player.onplaying = () => {
      console.log('playing')
    }
    player.onwaiting = () => {
      console.log('waiting')
    }
    player.ontimeupdate = () => {
      console.log('timeupdate...', player.currentTime)
      setCurTime(player.currentTime)
    }
    player.onvolumechange = (e) => {
      console.log('volumechange...', e)
    }
    return () => {
      //
    }
  }, [])

  useEffect(() => {
    const { current: player } = audioRef
    if (!player) {
      return
    }
    if (visible === undefined || !player) {
      return
    }
    if (!visible) {
      player.pause()
    } else if (autoplay) {
      player.play()
    }
  }, [autoplay, visible])

  return (
    <>
      <audio ref={audioRef} src={src} />
      {audioRef.current && (
        <div className={styles.audio}>
          <div className={styles.switch} onClick={onPlay}>
            <Icon name={isPlay ? 'pause' : 'play'} color="#404040" size={24} />
          </div>
          <Progress audio={audioRef.current} curTime={curTime} duration={duration} />
          <div className={styles.time}>
            {formatSeconds(Math.floor(curTime))} / {formatSeconds(Math.floor(duration))}
          </div>
          <Volume onVolume={onVolume} />
        </div>
      )}
    </>
  )
}
export default AudioPlayer
