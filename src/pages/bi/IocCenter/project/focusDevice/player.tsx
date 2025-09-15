/*
 * @Author: linqibin
 * @Date: 2022-04-15 10:48:39
 * @LastEditors: liuyue
 * @LastEditTime: 2022-06-09 16:20:37
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { useAliplayer } from '@/hooks'
import Volume from './volume'
import { Icon } from '@/components'
import cx from 'classnames'
import { withFullScreen } from '@/hoc'
import styles from './player.vw.module.less'

type PropsType = {
  src: string
  onSnapshot?: (url: string, time: string) => void
  onFull?: (isFull: boolean) => void
  id: number
}

const FullScreen = withFullScreen(<Icon name="full-video" color="#FFFFFF" size={18} />)

export function useVideoFull(onFull?: (isFull: boolean) => void) {
  const [isFull, setIsFull] = useState(false)
  // 全屏
  const onClickFull = useCallback(
    (full) => {
      // 系统全屏，但视频尚未全屏
      if (full && !isFull) {
        setIsFull(full)
        onFull?.(full)
        return true
      } else {
        // 系统与视频都未全屏或系统与视频都已全屏
        setIsFull(!full)
        onFull?.(!full)
        return false
      }
    },
    [isFull, onFull],
  )
  const onCheckFull = useCallback(
    (full) => {
      console.log(full)
      // 通过系统按键退出全屏
      if (!full) {
        setIsFull(full)
        onFull?.(full)
      }
    },
    [onFull],
  )
  return {
    isFull,
    onClickFull,
    onCheckFull,
  }
}

const VideoPlayer: React.FC<PropsType> = ({ src, onFull, id }) => {
  const idTop = 'device-real-video-player'

  const { player } = useAliplayer({
    id: idTop + id,
    source: src,
    // width: '940px',
    // height: '550px',
    autoplay: true,
    isLive: true,
  })

  const { isFull, onCheckFull, onClickFull } = useVideoFull(onFull)

  // 声音
  const onVolume = useCallback(
    (volume) => {
      player.current?.setVolume(volume)
    },
    [player],
  )

  return (
    <div className={cx(styles['video-container'], { [styles['full-screen']]: isFull })}>
      <div id={idTop + id} className={styles.video} />
      <div className={styles.controls}>
        <div className={styles.icon} title="音量">
          <Volume size={18} onVolume={onVolume} />
        </div>
        <div className={styles.icon} title="全屏">
          <FullScreen onClick={onClickFull} onCheck={onCheckFull} />
        </div>
      </div>
    </div>
  )
}
export default VideoPlayer
