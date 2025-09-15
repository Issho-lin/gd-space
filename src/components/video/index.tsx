/*
 * @Author: linqibin
 * @Date: 2022-04-06 16:18:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-29 09:09:02
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Icon from '../icon'
import Progress from './progress'
import { useAliplayer } from '@/hooks'
import Volume from './volume'
import styles from './index.module.less'
import { formatSeconds } from '@/utils/format'
import Speed from './speed'
import { withFullScreen } from '@/hoc'
import { useTranslation } from 'react-i18next'
const FullScreen = withFullScreen(<Icon name="full-video" title="全屏" color="#FFFFFF" size={18} />)
const AliVideoPlayer: React.FC<{
  src?: string
  width?: string
  height?: string
}> = ({ src, width, height }) => {
  const { t } = useTranslation('components')
  const [curTime, setCurTime] = useState(0)
  const [isPlay, setIsPlay] = useState(false)
  const videoRef = useRef<HTMLDivElement>(null)
  const id = useMemo(() => {
    return `video-player-id-${new Date().getTime()}`
  }, [])
  const { player, duration } = useAliplayer({
    id,
    source: src,
    autoplay: true,
    width,
    height,
  })
  useEffect(() => {
    player.current?.on('timeupdate', () => {
      const cur = player.current?.getCurrentTime()
      setCurTime(cur || 0)
    })
    player.current?.on('play', () => {
      setIsPlay(true)
    })
    player.current?.on('pause', () => {
      setIsPlay(false)
    })
  }, [player])

  // 声音
  const onVolume = useCallback(
    (v) => {
      player.current?.setVolume(v)
    },
    [player],
  )

  // 倍速
  const onSpeed = useCallback(
    (v) => {
      player.current?.setSpeed(v)
    },
    [player],
  )

  // 播放暂停
  const onPlay = useCallback(() => {
    if (!player.current) {
      return
    }
    if (!isPlay) {
      player.current.play()
    } else {
      player.current.pause()
    }
  }, [isPlay, player])

  // 快进快退
  const onFFAndFR = useCallback(
    (v) => {
      if (v) {
        // 快进
        setCurTime((pre) => {
          const cur = pre + 5 > duration ? duration : pre + 5
          player.current?.seek(cur)
          return cur
        })
      } else {
        // 快退
        setCurTime((pre) => {
          const cur = pre - 5 < 0 ? 0 : pre - 5
          player.current?.seek(cur)
          return cur
        })
      }
    },
    [duration, player],
  )
  return (
    <div ref={videoRef} className={styles['video-container']}>
      <div id={id} className={styles.video} />
      <div className={styles['control-box']}>
        <Progress curTime={curTime} duration={duration} player={player} />
        <div className={styles.control}>
          <div className={styles.switch}>
            <Icon name={isPlay ? 'pause' : 'play'} color="#ffffff" onClick={onPlay} size={16} />
            <span className={styles.time}>
              {formatSeconds(Math.floor(curTime))} / {formatSeconds(Math.floor(duration))}
            </span>
          </div>
          <div id={`tool-${id}`} className={styles.tool}>
            <Icon
              name="speed-reverse"
              title={t('$快退5s$')}
              size={18}
              onClick={() => onFFAndFR(false)}
            />
            <Icon name="speed" size={18} title={t('$快进5s$')} onClick={() => onFFAndFR(true)} />
            <Volume
              size={18}
              placement="top"
              onVolume={onVolume}
              getPopupContainer={() => document.getElementById(`tool-${id}`)}
            />
            <Speed
              onSpeed={onSpeed}
              getPopupContainer={() => document.getElementById(`tool-${id}`)}
            />
            {/* <Icon name="screenshot" color="#FFFFFF" size={18} onClick={snapshot} /> */}
            <FullScreen el={videoRef.current} />
          </div>
        </div>
      </div>
    </div>
  )
}
export default React.memo(AliVideoPlayer, (prev, next) => prev.src === next.src)
