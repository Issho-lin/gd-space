/*
 * @Author: linqibin
 * @Date: 2022-04-06 16:31:16
 * @LastEditors: linqibin
 * @LastEditTime: 2023-02-23 09:45:13
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import styles from './progress.module.less'
import type { PlayerType } from '@/hooks/video/useAliplayer'

const Progress: React.FC<{
  curTime: number
  duration: number
  player: React.MutableRefObject<PlayerType | null>
}> = ({ curTime, duration, player }) => {
  const ref = useRef<HTMLDivElement>(null)
  const isPointMove = useRef(false)

  const [percent, setPercent] = useState(0)

  const updatePercent = useCallback((clientX: number) => {
    const { current: el } = ref
    if (!el) {
      return 0
    }
    const { x: pointerStartX } = el.getBoundingClientRect()
    const moveX = clientX - pointerStartX
    const { clientWidth: max } = el
    const pointerX = moveX < 0 ? 0 : moveX > max ? max : moveX
    const per = (pointerX / max) * 100
    return per
  }, [])

  // 指针鼠标按下事件监听
  const onPointerMouseDown = useCallback(
    (e: React.MouseEvent<HTMLElement, MouseEvent>) => {
      e.preventDefault()
      isPointMove.current = true
      const per = updatePercent(e.clientX)
      setPercent(per)
      player.current?.pause()
    },
    [player, updatePercent],
  )

  // 鼠标移动事件
  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      e.preventDefault()
      if (isPointMove.current === false) {
        return
      }
      const per = updatePercent(e.clientX)
      setPercent(per)
      player.current?.seek((per / 100) * duration)
    },
    [duration, player, updatePercent],
  )

  // 鼠标抬起事件
  const onMouseUp = useCallback(
    (e: MouseEvent) => {
      e.preventDefault()
      if (isPointMove.current) {
        player.current?.seek((percent / 100) * duration)
        player.current?.play()
      }
      isPointMove.current = false
    },
    [duration, percent, player],
  )

  const onBarClick = useCallback(
    (e) => {
      const per = updatePercent(e.clientX)
      setPercent(per)
      player.current?.seek((per / 100) * duration)
    },
    [duration, player, updatePercent],
  )

  useEffect(() => {
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }
  }, [onMouseMove, onMouseUp])

  useEffect(() => {
    if (!duration) {
      setPercent(0)
      return
    }
    setPercent((curTime / duration) * 100)
  }, [curTime, duration])

  return (
    <div className={styles.progress}>
      <div ref={ref} className={styles.bar} onClick={onBarClick}>
        <div className={styles.outer}>
          <div className={styles.inner} style={{ width: `${percent}%` }} />
          <div
            className={styles.pointer}
            style={{ left: `${percent}%` }}
            onMouseDown={onPointerMouseDown}
          />
        </div>
      </div>
    </div>
  )
}
export default Progress
