/*
 * @Author: linqibin
 * @Date: 2022-04-12 11:36:02
 * @LastEditors: liuyue
 * @LastEditTime: 2022-06-21 19:29:24
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Modal } from '@/components'
import { useState } from 'react'
import VideoPlayer from './player'
import cx from 'classnames'
import styles from './video.vw.module.less'

type PropsType = {
  visible: boolean
  onCancel?: () => void
  src: string
  deviceName?: string
  time?: string
  id: number
}

const Video: React.FC<PropsType> = ({ visible, onCancel, src, deviceName, time, id }) => {
  const [isFull, setIsFull] = useState(false)
  return (
    <Modal
      visible={visible}
      wrapClassName={cx('map-video-player-modal', { ['full-video-modal']: isFull })}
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
    >
      <VideoPlayer src={src} onFull={setIsFull} id={id} />
    </Modal>
  )
}
export default Video
