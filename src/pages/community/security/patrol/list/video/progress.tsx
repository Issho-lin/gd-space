/*
 * @Author: linqibin
 * @Date: 2022-04-06 16:31:16
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 17:51:05
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Icon } from '@/components'
import { useCallback, useEffect, useRef, useState } from 'react'
import { formatSeconds } from '@/utils/format'
import { useResize } from '@/hooks'
import styles from './progress.module.less'

const Progress: React.FC<{
  onPlayOrPause?: (isPlay: boolean, onpause?: () => void) => void
  onSeek?: (time: number) => void
  curTime: number
  duration: number
}> = ({ onPlayOrPause, curTime, duration, onSeek }) => {
  const ref = useRef<HTMLDivElement>(null)
  const isPointMove = useRef(false)
  const pointerStartX = useRef(0)
  const maxLeft = useRef(0)

  const [isPlay, setIsPlay] = useState(false)
  const [percent, setPercent] = useState(0)

  const handlePlayOrPause = useCallback(() => {
    setIsPlay((s) => {
      onPlayOrPause?.(!s, () => {
        console.log('end--------')
        setIsPlay(false)
      })
      return !s
    })
  }, [onPlayOrPause, setIsPlay])

  // 指针鼠标按下事件监听
  const onPointerMouseDown = useCallback(
    (e: React.MouseEvent<HTMLElement, MouseEvent>) => {
      e.preventDefault()
      console.log('pointer')
      isPointMove.current = true
      setIsPlay(false)
      onPlayOrPause?.(false)
    },
    [onPlayOrPause],
  )

  //   鼠标移动事件
  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      e.preventDefault()
      if (isPointMove.current === false) {
        return
      }
      const moveX = e.clientX - pointerStartX.current
      const { current: max } = maxLeft
      // setPointerX(moveX < 0 ? 0 : moveX > max ? max : moveX)
      const pointerX = moveX < 0 ? 0 : moveX > max ? max : moveX
      console.log(pointerX)
      const per = (pointerX / max) * 100
      setPercent(per)
      //   onDrag?.((per / 100) * duration)
      onSeek?.((per / 100) * duration)
    },
    [duration, onSeek],
  )

  //   鼠标抬起事件
  const onMouseUp = useCallback(
    (e: MouseEvent) => {
      e.preventDefault()
      if (isPointMove.current) {
        onSeek?.((percent / 100) * duration)
        setIsPlay(true)
        onPlayOrPause?.(true)
      }
      isPointMove.current = false
    },
    [duration, onPlayOrPause, onSeek, percent],
  )

  const handleResize = useCallback(() => {
    const { current: el } = ref
    if (!el) {
      return
    }
    const { clientWidth } = el
    maxLeft.current = clientWidth
    const { x } = el.getBoundingClientRect()
    pointerStartX.current = x
  }, [])

  const onBarClick = useCallback(
    (e) => {
      const moveX = e.clientX - pointerStartX.current
      const { current: max } = maxLeft
      const pointerX = moveX < 0 ? 0 : moveX > max ? max : moveX
      console.log(pointerX)
      const per = (pointerX / max) * 100
      setPercent(per)
      // onDrag?.((per / 100) * duration)
      onSeek?.((per / 100) * duration)
      console.log(e.clientX - pointerStartX.current)
    },
    [duration, onSeek],
  )

  useResize(handleResize, true)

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
      <Icon name={isPlay ? 'pause' : 'play'} color="#ffffff" onClick={handlePlayOrPause} />
      <span className={styles.time}>{formatSeconds(Math.floor(curTime))}</span>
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
      <span className={styles.time}>{formatSeconds(Math.floor(duration))}</span>
    </div>
  )
}
export default Progress
