/*
 * @Author: linqibin
 * @Date: 2024-01-16 10:17:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-13 11:47:55
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import VideoPlayer from '@/pages/community/security/monitor/map/live'
import styles from './video.module.less'
import { Icon } from '@/components'
// import { withFullScreen } from '@/hoc'

type PropsType = {
  source: string
  onTokenRefresh?: VoidFunction
  onClose?: VoidFunction
  name?: string
  productCode?: string
  accessToken?: string
  visible?: boolean
}

// const FullScreen = withFullScreen(<Icon type="fullPage" color="#FFFFFF" size={16} />)

const VideoModal: React.FC<PropsType> = ({
  source,
  onClose,
  name,
  onTokenRefresh,
  productCode,
  accessToken,
  visible,
}) => {
  return (
    <div className={styles.video_container}>
      <div className={styles.top}>
        <span>{name}</span>
        <span className={styles.close} onClick={onClose}>
          <Icon name="close" />
        </span>
      </div>
      <div id="video_container" className={styles.video}>
        {visible && (
          <VideoPlayer
            id="emap-device-video"
            src={source}
            onTokenRefresh={onTokenRefresh}
            control
            productCode={productCode}
            accessToken={accessToken}
            width={334}
            height={209}
          />
        )}
      </div>
    </div>
  )
}
export default VideoModal
