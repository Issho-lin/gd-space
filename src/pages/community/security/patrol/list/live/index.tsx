/*
 * @Author: linqibin
 * @Date: 2022-04-22 15:39:22
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 17:50:34
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
/*
 * @Author: linqibin
 * @Date: 2022-04-06 16:18:43
 * @LastEditors: linqibin
 * @LastEditTime: 2022-04-22 09:14:19
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useEffect, useMemo } from 'react'
import { Icon } from '@/components'
import { useAliplayer } from '@/hooks'
import Volume from '../../../monitor/history/video/volume'
import { Empty } from 'antd'
import styles from './index.module.less'

const VideoPlayer: React.FC<{
  src?: string
  devId?: number
  deviceName?: string
  onSnapshot?: (url: string) => void
  onStart?: (id: number) => void
  onTimeupdate?: (cur: number) => void
}> = ({ src, onSnapshot, devId, onStart, onTimeupdate, deviceName }) => {
  const id = useMemo(() => {
    return `video-player-id-${devId}`
  }, [devId])

  const { player, snapshot } = useAliplayer({
    id,
    source: src,
    autoplay: true,
    isLive: true,
  })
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

  useEffect(() => {
    if (!onTimeupdate || !src) {
      return
    }
    player.current?.on('timeupdate', () => {
      const cur = player.current?.getCurrentTime()
      if (cur) {
        onTimeupdate(cur)
      }
    })
  }, [onTimeupdate, player, src])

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
            <div className={styles['device-name']}>{deviceName}</div>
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
        </div>
      )}
    </div>
  )
}
export default React.memo(
  VideoPlayer,
  (prev, next) =>
    prev.src === next.src && prev.devId === next.devId && prev.onStart === next.onStart,
)
