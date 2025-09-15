/*
 * @Author: linqibin
 * @Date: 2022-04-12 11:36:02
 * @LastEditors: linqibin
 * @LastEditTime: 2025-01-21 15:46:58
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Modal } from '@/components'
import { useEffect, useState } from 'react'
import VideoPlayer from './player'
import cx from 'classnames'
import styles from './video.module.less'

type PropsType = {
  visible: boolean
  onCancel?: () => void
  src: string
  deviceName?: string
  time?: string
  onSnapshot?: (url: string, time: string) => void
  productCode?: string
  accessToken?: string
  devId?: number
  isPtzControl?: number
  videoPlayPlugin?: number
}

const Video: React.FC<PropsType> = ({
  visible,
  onCancel,
  src,
  onSnapshot,
  deviceName,
  time,
  productCode,
  accessToken,
  devId,
  isPtzControl,
  videoPlayPlugin,
}) => {
  const [isFull, setIsFull] = useState(false)
  const [showVideo, setShowVideo] = useState(false)

  useEffect(() => {
    if (visible) {
      setShowVideo(true)
    } else {
      setTimeout(() => {
        setShowVideo(false)
      }, 500)
    }
  }, [visible])

  return (
    <Modal
      open={visible}
      wrapClassName={cx('security-video-player-modal', { ['full-video-modal']: isFull })}
      title={
        <div className={styles.title}>
          <span className={styles['device-name']}>{deviceName}</span>
          <span className={styles.time}>{time}</span>
        </div>
      }
      onCancel={onCancel}
      footer={null}
      width={940}
      centered
      styles={{ header: { marginBottom: 0 } }}
      // forceRender={false}
    >
      {showVideo && (
        <VideoPlayer
          src={src}
          onSnapshot={onSnapshot}
          onFull={setIsFull}
          productCode={productCode}
          videoPlayPlugin={videoPlayPlugin}
          accessToken={accessToken}
          devId={devId}
          isPtzControl={isPtzControl}
        />
      )}
    </Modal>
  )
}
export default Video
