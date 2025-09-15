/*
 * @Author: linqibin
 * @Date: 2022-03-31 17:01:00
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-13 18:37:47
 * @Description: 分屏视频播放器
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Icon } from '@/components'
import { useAliplayer } from '@/hooks'
import dayjs from 'dayjs'
import React, { useCallback, useRef } from 'react'
import cx from 'classnames'
import { withFullScreen } from '@/hoc'
import styles from './live.module.less'

type PropsType = {
  onDetail?: (id: string) => void
  onSnapshot?: (url: string, time: string, id: string) => void
  onPlayback?: () => void
  onCollect?: () => void
  onChangeSource?: () => void
  onCancle?: () => void
  src?: string
  control?: boolean
  focus?: boolean
  id: string
  deviceName?: string
  actions?: string[]
}

const FullScreen = withFullScreen(<Icon name="full-video" color="#FFFFFF" size={18} />)

const VideoPlayer: React.FC<PropsType> = ({
  onSnapshot,
  onPlayback,
  src,
  control,
  id,
  deviceName,
  actions = [],
}) => {
  const { snapshot } = useAliplayer({
    id,
    source: src,
    isLive: true,
    autoplay: true,
  })

  const contentRef = useRef<HTMLDivElement>(null)

  // 截图
  const handleScreenshot = useCallback(() => {
    const url = snapshot()
    if (url) {
      onSnapshot?.(url, dayjs().format('YYYY-MM-DD HH:mm:ss'), `${id}-container`)
    }
  }, [id, onSnapshot, snapshot])

  return (
    <div
      ref={contentRef}
      id={`${id}-container`}
      className={cx(styles['video-container'], { [styles.ready]: !!src })}
    >
      {/* <video ref={videoRef} controls={false} /> */}
      <div id={id} className={styles.video} />
      {!!src && !!control && (
        <div className={styles.control}>
          {!!deviceName && (
            <div title={deviceName} className={cx(styles['device-name'], 'text-over-ellipsis')}>
              {deviceName}
            </div>
          )}
          <div className={styles.tool}>
            {!!onSnapshot && actions?.includes('snapshot') && (
              <Icon name="screenshot" color="#FFFFFF" size={18} onClick={handleScreenshot} />
            )}
            {!!onPlayback && actions?.includes('history') && (
              <Icon name="playback" color="#FFFFFF" size={18} onClick={onPlayback} />
            )}
            <FullScreen el={contentRef.current} />
          </div>
        </div>
      )}
    </div>
  )
}
export default React.memo(
  VideoPlayer,
  (prev, next) => prev.src === next.src && prev.focus === next.focus,
)
