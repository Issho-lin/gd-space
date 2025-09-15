/*
 * @Author: linqibin
 * @Date: 2022-04-11 15:14:34
 * @LastEditors: linqibin
 * @LastEditTime: 2025-01-17 15:45:03
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Icon } from '@/components'
import { Tooltip } from 'antd'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import styles from './volume.module.less'

const Volume: React.FC<{
  onVolume?: (volume: number) => void
  size?: number
  placement?: 'top' | 'bottom'
  getPopupContainer?: any
}> = ({ onVolume, size = 20, placement = 'top', getPopupContainer }) => {
  const ref = useRef<HTMLDivElement>(null)
  const isPointMove = useRef(false)

  const [pointerY, setPointerY] = useState(100)

  const volume = useMemo(() => {
    return (100 - pointerY) / 100
  }, [pointerY])

  const onPointerMouseDown = useCallback((e: React.MouseEvent<HTMLElement, MouseEvent>) => {
    e.preventDefault()
    isPointMove.current = true
  }, [])

  //   鼠标移动事件
  const onMouseMove = useCallback((e: MouseEvent) => {
    if (isPointMove.current === false) {
      return
    }
    const { current } = ref
    if (!current) {
      return
    }
    e.preventDefault()
    const { y: pointerStartY } = current.getBoundingClientRect()
    const moveY = e.clientY - pointerStartY

    const { clientHeight: max } = current

    setPointerY(moveY < 0 ? 0 : moveY > max ? max : moveY)
  }, [])

  //   鼠标抬起事件
  const onMouseUp = useCallback((e: MouseEvent) => {
    e.preventDefault()
    isPointMove.current = false
  }, [])

  useEffect(() => {
    onVolume?.(volume)
  }, [onVolume, volume])

  useEffect(() => {
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }
  }, [onMouseMove, onMouseUp])
  return (
    <div className={styles.speed}>
      <Tooltip
        trigger={['click']}
        placement={placement}
        overlayClassName="video-player-volume-overlay"
        getPopupContainer={getPopupContainer}
        zIndex={100003}
        title={
          <div className={styles.volume}>
            {/* <span className={styles.volume_num}>{Math.ceil(volume)}</span> */}
            <div ref={ref} className={styles.bar}>
              <div className={styles.inner} style={{ height: `${volume * 100}%` }} />
              <div
                className={styles.pointer}
                onMouseDown={onPointerMouseDown}
                style={{ bottom: `${volume * 100}%` }}
              />
            </div>
          </div>
        }
      >
        <Icon name={volume <= 0 ? 'mute' : 'volume'} color="#ffffff" size={size} />
      </Tooltip>
    </div>
  )
}
export default Volume
