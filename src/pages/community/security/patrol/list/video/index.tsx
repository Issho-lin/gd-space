/*
 * @Author: linqibin
 * @Date: 2022-04-06 16:18:43
 * @LastEditors: linqibin
 * @LastEditTime: 2022-04-22 09:14:19
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useMemo, useState } from 'react'
import { Icon } from '@/components'
import Progress from './progress'
import { useAliplayer } from '@/hooks'
import Volume from '../../../monitor/history/video/volume'
import { Empty } from 'antd'
import styles from './index.module.less'

const VideoPlayer: React.FC<{
  src?: string
  devId?: number
  onSnapshot?: (url: string) => void
  onStart?: (id: number) => void
}> = ({ src, onSnapshot, devId, onStart }) => {
  const [curTime, setCurTime] = useState(0)

  const id = useMemo(() => {
    return `video-player-id-${new Date().getTime()}`
  }, [])

  const { player, duration, snapshot } = useAliplayer({
    id,
    source: src,
    autoplay: false,
  })

  const onPlayOrPause = useCallback(
    (isPlay, cb) => {
      if (isPlay) {
        console.log('play')
        player.current?.play()
        player.current?.on('timeupdate', () => {
          const cur = player.current?.getCurrentTime()
          setCurTime(cur || 0)
        })
        player.current?.on('ended', () => {
          console.log('*****')
          setCurTime(0)
          cb?.()
        })
      } else {
        console.log('pause')
        player.current?.pause()
      }
    },
    [player],
  )
  // 拖拽定点播放
  const onSeek = useCallback(
    (time) => {
      setCurTime(time)
      player.current?.seek(time)
    },
    [player],
  )
  //   声音
  const onVolume = useCallback(
    (v) => {
      player.current?.setVolume(v)
    },
    [player],
  )

  // 全屏
  const onFull = useCallback(() => {
    player.current?.fullscreenService?.requestFullScreen()
  }, [player])

  // 截图
  const handleSnapshot = useCallback(() => {
    const url = snapshot()
    if (url) {
      onSnapshot?.(url)
    }
  }, [onSnapshot, snapshot])

  return (
    <div className={styles['video-container']}>
      {/* <video src="" /> */}
      <div id={id} className={styles.video} />
      {!devId && <Empty className={styles.empty} image={Empty.PRESENTED_IMAGE_SIMPLE} />}
      {!!devId && !src && (
        <Icon
          name="play-circle"
          size={50}
          onClick={() => onStart?.(devId)}
          className={styles['play-circle']}
        />
      )}
      {!!src && (
        <div className={styles['control-box']}>
          <div className={styles.control}>
            <div className={styles['device-name']}>东门门口监控</div>
            <div id={`tool-${id}`} className={styles.tool}>
              <Volume
                size={18}
                placement="bottom"
                onVolume={onVolume}
                getPopupContainer={() => document.getElementById(`tool-${id}`)}
              />
              <Icon name="screenshot" color="#FFFFFF" size={18} onClick={handleSnapshot} />
              <Icon name="full-video" onClick={onFull} color="#FFFFFF" size={18} />
            </div>
          </div>
          <Progress
            curTime={curTime}
            duration={duration}
            onPlayOrPause={onPlayOrPause}
            onSeek={onSeek}
          />
        </div>
      )}
    </div>
  )
}
export default React.memo(
  VideoPlayer,
  (prev, next) => prev.src === next.src && prev.devId === next.devId,
)
