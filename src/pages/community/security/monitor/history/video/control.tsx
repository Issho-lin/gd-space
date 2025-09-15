/*
 * @Author: linqibin
 * @Date: 2022-03-31 08:32:47
 * @LastEditors: linqibin
 * @LastEditTime: 2025-05-12 14:17:30
 * @Description: 播放控件
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import Progress from './progress'
import Speed from './speed'
import Volume from './volume'
import { Icon } from '@/components'
import styles from './control.module.less'
import { withFullScreen } from '@/hoc'
import SpeedX2 from './speedX2'

const FullScreen = withFullScreen(<Icon name="full-video" color="#FFFFFF" size={18} />)

const Control: React.FC<{
  id: string
  onSpeed?: (speed?: number, mode?: number) => void
  onFull?: () => void
  onVolume?: (volume: number) => void
  duration: number
  onSeeked?: (time: number) => void
  curTime: number
  onPointerMouseDown?: () => void
  onPointerMouseUp?: () => void
  beginTime?: string
  seekTime?: string
  onFF?: (ff: boolean) => void
  visible?: boolean
  scale?: boolean
  status?: string
  onPlay?: (status?: string) => void
  el: any
  fullRef?: any
  speedMode?: number
  speed?: number
}> = ({
  id,
  onSpeed,
  onVolume,
  duration,
  onSeeked,
  curTime,
  onPointerMouseDown,
  onPointerMouseUp,
  beginTime,
  onFF,
  visible,
  scale,
  status,
  onPlay,
  el,
  fullRef,
  speedMode,
  speed,
}) => {
  return (
    <div className={styles.control}>
      <Progress
        duration={duration}
        curTime={curTime}
        beginTime={beginTime}
        onSeeked={onSeeked}
        onPointerMouseDown={onPointerMouseDown}
        onPointerMouseUp={onPointerMouseUp}
        visible={visible}
        scale={scale}
      />
      <div className={styles.tool}>
        <div className={styles['play-icon']} title={status === 'pause' ? '播放' : '暂停'}>
          <Icon
            onClick={() => onPlay?.(status)}
            name={status === 'pause' ? 'play2' : 'pause2'}
            size={20}
          />
        </div>
        {speedMode === 2 ? (
          <SpeedX2 onSpeed={onSpeed} speed={speed} />
        ) : (
          <Speed onSpeed={onSpeed} getPopupContainer={() => document.getElementById(id)} />
        )}
        {!!onFF && (
          <>
            <div className={styles.icon} title="快退 -15s">
              <Icon name="speed-reverse" size={20} onClick={() => onFF?.(false)} />
            </div>
            <div className={styles.icon} title="快进 +15s">
              <Icon name="speed" size={20} onClick={() => onFF?.(true)} />
            </div>
          </>
        )}
        <div className={styles.icon} title="音量">
          <Volume onVolume={onVolume} getPopupContainer={() => document.getElementById(id)} />
        </div>
        {!!el && (
          <div className={styles.icon} title="全屏">
            {/* <Icon name="full-video" size={20} onClick={onFull} /> */}
            <FullScreen ref={fullRef} el={el} />
          </div>
        )}
      </div>
    </div>
  )
}
export default Control
