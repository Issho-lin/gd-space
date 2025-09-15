/*
 * @Author: linqibin
 * @Date: 2022-03-31 08:56:33
 * @LastEditors: linqibin
 * @LastEditTime: 2023-01-10 16:55:12
 * @Description: 进度条
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
// import { useResize } from '@/hooks'
import dayjs from 'dayjs'
import styles from './progress.module.less'
import type { RecAreaType } from '@/api/community/security/video'
import { message } from 'antd'

const Progress: React.FC<{
  duration: number
  seekTo?: (time: number) => void
  onSeeked?: (time: number) => void
  curTime: number
  beginTime?: string
  onPointerMouseDown?: () => void
  onPointerMouseUp?: () => void
  onLineMouseMove?: (time: number) => void
  visible?: boolean
  scale?: boolean
  recArea: RecAreaType[]
}> = ({
  duration,
  seekTo,
  onSeeked,
  curTime,
  beginTime,
  onPointerMouseDown,
  onPointerMouseUp,
  onLineMouseMove,
  scale,
  recArea,
}) => {
  const ref = useRef<HTMLDivElement>(null)
  const isPointMove = useRef(false)
  const maxLeft = useRef(0)
  const pointerStart = useRef(0)

  const [percent, setPercent] = useState(0)
  const [hoverTime, setHoverTime] = useState('')
  const [hoverX, setHoverX] = useState(0)

  const reacTimeStamp = useMemo(() => {
    if (!recArea) {
      return []
    }
    return recArea.map((item) => ({
      startTime: new Date(item.startTime).getTime(),
      endTime: new Date(item.endTime).getTime(),
    }))
  }, [recArea])

  const isBetweenRecArea = useCallback(
    (time) => {
      if (!beginTime) {
        return false
      }
      const cur = new Date(beginTime).getTime() + time * 1000
      for (const item of reacTimeStamp) {
        if (item.startTime <= cur && item.endTime >= cur) {
          return true
        }
      }
      return false
    },
    [beginTime, reacTimeStamp],
  )

  // const getNextEndTime = useCallback(
  //   (time) => {
  //     if (!beginTime || !duration) {
  //       return -1
  //     }
  //     // const time = (percent / 100) * duration
  //     const cur = new Date(beginTime).getTime() + time * 1000
  //     // console.log('cur--------------', dayjs(cur).format('YYYY-MM-DD HH:mm:ss'))
  //     for (const item of reacTimeStamp) {
  //       if (item.startTime <= cur && item.endTime >= cur) {
  //         return item.endTime
  //       }
  //     }
  //     return -1
  //   },
  //   [beginTime, duration, reacTimeStamp],
  // )

  // const [nextEndTime, getNextEndTime] = useReducer((_pre: any, { time }: { time: number }) => {
  //   return calcNextTime(time)
  // }, -1)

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
      setPercent((prev) => {
        pointerStart.current = prev
        return per
      })
      onPointerMouseDown?.()
    },
    [duration, onPointerMouseDown, updatePercent],
  )
  // 鼠标移动事件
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
  // 鼠标抬起事件
  const onMouseUp = useCallback(
    (e: MouseEvent) => {
      e.preventDefault()
      if (!duration) {
        return
      }

      if (isPointMove.current) {
        if (!isBetweenRecArea((percent / 100) * duration)) {
          message.info('该时间段没有相应资源，请选择标红区域进行查看')
          seekTo?.((pointerStart.current / 100) * duration)
        } else {
          onSeeked?.((percent / 100) * duration)
        }
        onPointerMouseUp?.()
      }
      isPointMove.current = false
    },
    [duration, isBetweenRecArea, onPointerMouseUp, onSeeked, percent, seekTo],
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
      if (!isBetweenRecArea((per / 100) * duration)) {
        message.info('该时间段没有相应资源，请选择标红区域进行查看')
        return
      }
      onPointerMouseDown?.()
      onSeeked?.((per / 100) * duration)
      setPercent(per)
    },
    [duration, isBetweenRecArea, onPointerMouseDown, onSeeked, updatePercent],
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

  const recAreaDataList = useMemo(() => {
    if (!beginTime || !duration) {
      return []
    }
    const total = duration * 1000
    return reacTimeStamp.map((item) => ({
      left: ((item.startTime - new Date(beginTime).getTime()) / total) * 100,
      width: ((item.endTime - item.startTime) / total) * 100,
    }))
  }, [beginTime, duration, reacTimeStamp])

  useEffect(() => {
    if (!recAreaDataList.length) {
      return
    }
    const { left } = recAreaDataList[0]
    const time = (left / 100) * duration
    seekTo?.(time)
  }, [duration, seekTo, recAreaDataList])

  // useEffect(() => {
  //   if (!beginTime || !percent || !duration) {
  //     return
  //   }
  //   const time = (percent / 100) * duration
  //   const cur = new Date(beginTime).getTime() + time * 1000
  //   const nextEndTime = getNextEndTime(time)
  //   const idx = reacTimeStamp.findIndex(item => item.endTime === nextEndTime)
  //   if (idx === reacTimeStamp.length - 1) {
  //     return
  //   }
  //   if (cur >= nextEndTime) {
  //     const nextStart = recAreaDataList[idx + 1].left / 100 * duration
  //     onSeeked?.(nextStart)
  //   }
  // }, [beginTime, duration, getNextEndTime, onSeeked, percent, reacTimeStamp, recAreaDataList])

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
        {recAreaDataList.map((item, idx) => (
          <span
            // eslint-disable-next-line react/no-array-index-key
            key={idx}
            className={styles['rec-area-block']}
            style={{
              left: `${item.left}%`,
              width: `${item.width}%`,
            }}
          />
        ))}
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
