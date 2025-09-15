/*
 * @Author: linqibin
 * @Date: 2022-03-31 08:56:33
 * @LastEditors: linqibin
 * @LastEditTime: 2023-01-10 10:10:34
 * @Description: 进度条
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
// import { useResize } from '@/hooks'
import dayjs from 'dayjs'
import styles from './progress.module.less'

const Progress: React.FC<{
  duration: number
  onSeeked?: (time: number) => void
  curTime: number
  beginTime?: string
  onPointerMouseDown?: () => void
  onPointerMouseUp?: () => void
  onLineMouseMove?: (time: number) => void
  visible?: boolean
  scale?: boolean
}> = ({
  duration,
  onSeeked,
  curTime,
  beginTime,
  onPointerMouseDown,
  onPointerMouseUp,
  onLineMouseMove,
  scale,
}) => {
  const ref = useRef<HTMLDivElement>(null)
  const isPointMove = useRef(false)
  const maxLeft = useRef(0)

  const [percent, setPercent] = useState(0)
  const [hoverTime, setHoverTime] = useState('')
  const [hoverX, setHoverX] = useState(0)

  const getStartX = useCallback(() => {
    const { current: el } = ref
    if (!el) {
      return 0
    }
    const { clientWidth } = el
    maxLeft.current = clientWidth
    const { x } = el.getBoundingClientRect()
    return x
  }, [])

  const updatePercent = useCallback(
    (clientX: number) => {
      const startX = getStartX()
      const moveX = clientX - startX
      const { current: max } = maxLeft
      const pointerX = moveX < 0 ? 0 : moveX > max ? max : moveX
      const per = (pointerX / max) * 100
      return per
    },
    [getStartX],
  )

  // 构建时间刻度
  const timeLine = useMemo(() => {
    return new Array(12).fill(0).map((_item, index) => `${index * 2 + 1}`.padStart(2, '0') + ':00')
  }, [])
  // 指针鼠标按下事件监听
  const onMouseDown = useCallback(
    (e: React.MouseEvent<HTMLElement, MouseEvent>) => {
      if (!duration) {
        return
      }
      e.preventDefault()
      e.stopPropagation()
      isPointMove.current = true
      const per = updatePercent(e.clientX)
      setPercent(per)
      onPointerMouseDown?.()
    },
    [duration, onPointerMouseDown, updatePercent],
  )
  //   鼠标移动事件
  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isPointMove.current || !duration) {
        return
      }
      e.preventDefault()
      const per = updatePercent(e.clientX)
      setPercent(per)
    },
    [duration, updatePercent],
  )
  //   鼠标抬起事件
  const onMouseUp = useCallback(
    (e: MouseEvent) => {
      e.preventDefault()
      if (isPointMove.current) {
        onSeeked?.((percent / 100) * duration)
        onPointerMouseUp?.()
      }
      isPointMove.current = false
    },
    [duration, onPointerMouseUp, onSeeked, percent],
  )
  // 进度条鼠标移入事件
  const onBarMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement, MouseEvent>) => {
      e.preventDefault()
      if (!duration) {
        return
      }
      const per = updatePercent(e.clientX)
      const time = (per / 100) * duration
      if (!beginTime) {
        return
      }
      const str = dayjs(beginTime)
        .add(Math.floor(time) + 1, 'second')
        .format('HH:mm:ss')

      setHoverTime(str)
      setHoverX(per)
      onLineMouseMove?.(time)
    },
    [beginTime, duration, onLineMouseMove, updatePercent],
  )
  // 进度条点击事件
  const onBarClick = useCallback(
    (e: React.MouseEvent<HTMLElement, MouseEvent>) => {
      if (!duration) {
        return
      }
      e.preventDefault()
      e.stopPropagation()
      const per = updatePercent(e.clientX)
      onPointerMouseDown?.()
      onSeeked?.((per / 100) * duration)
      setPercent(per)
    },
    [duration, onPointerMouseDown, onSeeked, updatePercent],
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
    <div ref={ref} className={styles.progress} onMouseMove={onBarMouseMove}>
      <div className={styles['time-line']} onClick={onBarClick}>
        {scale &&
          timeLine.map((item) => (
            <span key={item} className={styles['time-line-item']}>
              {item}
            </span>
          ))}
        <div className={styles['time-line-split']}>
          {new Array(12 * 10).fill(0).map((item, index) => (
            // eslint-disable-next-line react/no-array-index-key
            <span key={index} className={styles['time-line-split-item']} />
          ))}
        </div>
      </div>
      {!!hoverTime && (
        <span
          className={styles['hover-time']}
          style={{ left: `${hoverX}%`, transform: `translateX(${hoverX > 95 ? '-100%' : 0})` }}
        >
          {hoverTime}
        </span>
      )}
      <div className={styles.pointer} onMouseDown={onMouseDown} style={{ left: `${percent}%` }} />
    </div>
  )
}
export default Progress
