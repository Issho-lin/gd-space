/*
 * @Author: linqibin
 * @Date: 2022-03-31 17:01:00
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 17:48:26
 * @Description: 分屏视频播放器
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Icon } from '@/components'
import { useVideo } from '@/hooks'
import React, { useCallback } from 'react'
import { useEffect } from 'react'
// import loadgif from '@/assets/img/gif/loading.gif'
import { withFullScreen } from '@/hoc'
import styles from './video.module.less'

const FullScreen = withFullScreen(<Icon name="full-video" color="#FFFFFF" size={18} />)

type PropsType = {
  onDetail?: () => void
  onSnapshot?: (url: string) => void
  onPlayback?: () => void
  onCollect?: () => void
  src?: string
  control?: boolean
  focus?: boolean
  deviceName?: string
}

const VideoPlayer: React.FC<PropsType> = ({
  onDetail,
  onSnapshot,
  onPlayback,
  src,
  control,
  onCollect,
  focus,
  deviceName,
}) => {
  const { ref: videoRef, init, loading, capture, overtime } = useVideo()

  const handleScreenshot = useCallback(() => {
    const dataurl = capture()
    if (dataurl) {
      onSnapshot?.(dataurl)
    }
  }, [capture, onSnapshot])

  useEffect(() => {
    if (!src) {
      videoRef.current?.pause()
      return
    }
    init({
      source: src,
      type: 'hls',
    })
  }, [init, src, videoRef])

  useEffect(() => {
    if (overtime && src) {
      init({
        source: src,
        type: 'hls',
      })
    }
  }, [init, overtime, src])

  return (
    <div className={styles['video-container']}>
      <video ref={videoRef} controls={false} />
      {loading && (
        <div className={styles.loading}>
          <img src={require('@/assets/img/gif/loading.gif')} alt="" />
        </div>
      )}
      {!!src && !!control && (
        <>
          <div className={styles.detail} onClick={onDetail}>
            <Icon name="details" color="#FFFFFF" />
          </div>
          <div className={styles.control}>
            {!!deviceName && <div className={styles['device-name']}>{deviceName}</div>}
            <div className={styles.tool}>
              <Icon name="screenshot" color="#FFFFFF" size={18} onClick={handleScreenshot} />
              <Icon
                name={focus ? 'collect-fill' : 'collect'}
                color="#F6B53A"
                size={18}
                onClick={onCollect}
              />
              <Icon name="playback" color="#FFFFFF" size={18} onClick={onPlayback} />
              {/* <Icon name="full-video" color="#FFFFFF" size={18} onClick={handleFullScreen} /> */}
              {!!videoRef.current && <FullScreen el={videoRef.current} />}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
export default React.memo(
  VideoPlayer,
  (prev, next) => prev.src === next.src && prev.focus === next.focus,
)
