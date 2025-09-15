/*
 * @Author: linqibin
 * @Date: 2022-03-31 08:32:47
 * @LastEditors: linqibin
 * @LastEditTime: 2023-01-10 14:34:05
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
import type { RecAreaType } from '@/api/community/security/video'

const FullScreen = withFullScreen(<Icon name="full-video" color="#FFFFFF" size={18} />)

const Control: React.FC<{
  id: string
  onSpeed?: (speed: number) => void
  onFull?: () => void
  onVolume?: (volume: number) => void
  duration: number
  seekTo?: (time: number) => void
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
  recArea: RecAreaType[]
}> = ({
  id,
  onSpeed,
  onVolume,
  duration,
  seekTo,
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
  recArea,
}) => {
  return (
    <div className={styles.control}>
      {visible && (
        <Progress
          duration={duration}
          curTime={curTime}
          beginTime={beginTime}
          seekTo={seekTo}
          onSeeked={onSeeked}
          onPointerMouseDown={onPointerMouseDown}
          onPointerMouseUp={onPointerMouseUp}
          visible={visible}
          scale={scale}
          recArea={recArea}
        />
      )}
      <div className={styles.tool}>
        <div className={styles['play-icon']} title={status === 'pause' ? '播放' : '暂停'}>
          <Icon
            onClick={() => onPlay?.(status)}
            name={status === 'pause' ? 'play2' : 'pause2'}
            size={20}
          />
        </div>
        <Speed onSpeed={onSpeed} getPopupContainer={() => document.getElementById(id)} />
        <div className={styles.icon} title="快退">
          <Icon name="speed-reverse" size={20} onClick={() => onFF?.(false)} />
        </div>
        <div className={styles.icon} title="快进">
          <Icon name="speed" size={20} onClick={() => onFF?.(true)} />
        </div>
        <div className={styles.icon} title="音量">
          <Volume onVolume={onVolume} getPopupContainer={() => document.getElementById(id)} />
        </div>
        {!!el && (
          <div className={styles.icon} title="全屏">
            {/* <Icon type="full-video" size={20} onClick={onFull} /> */}
            <FullScreen ref={fullRef} el={el} />
          </div>
        )}
      </div>
    </div>
  )
}
export default Control
