/*
 * @Author: liuyue
 * @Date: 2024-11-18 15:37:35
 * @LastEditors: liuyue
 * @LastEditTime: 2024-11-18 17:25:35
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import React, { useState } from 'react'
import styles from './index.module.less'
import cx from 'classnames'

// 将时间段字符串解析为日期对象，并确保日期部分相同
const parseTimeRange = (dateString, date) => {
  const [start, end] = dateString.split('~')
  const [startHour, startMinute] = start.split(':').map(Number)
  const [endHour, endMinute] = end.split(':').map(Number)
  return {
    start: new Date(date.getFullYear(), date.getMonth(), date.getDate(), startHour, startMinute),
    end: new Date(date.getFullYear(), date.getMonth(), date.getDate(), endHour, endMinute),
  }
}

const TimeSlotSelector: React.FC<{
  availableTimes: any
  bookedTimes: any
  appointmentDate: string
  selectedTimes: any[]
  setSelectedTimes: any
}> = ({ availableTimes, bookedTimes, appointmentDate, selectedTimes, setSelectedTimes }) => {
  const [isDragging, setIsDragging] = useState(false)

  // 生成时间段数组，每30分钟为一个时间段
  const generateTimeSlots = (start, end) => {
    const slots: any = []
    const current = new Date(start)
    while (current <= end) {
      slots.push(new Date(current))
      current.setMinutes(current.getMinutes() + 30)
    }
    return slots
  }

  const appointmentDateObj = new Date(appointmentDate)
  const timeSlots = generateTimeSlots(
    new Date(
      appointmentDateObj.getFullYear(),
      appointmentDateObj.getMonth(),
      appointmentDateObj.getDate(),
      availableTimes.start.getHours(),
      availableTimes.start.getMinutes(),
    ),
    new Date(
      appointmentDateObj.getFullYear(),
      appointmentDateObj.getMonth(),
      appointmentDateObj.getDate(),
      availableTimes.end.getHours(),
      availableTimes.end.getMinutes(),
    ),
  )
  const parsedBookedTimes = bookedTimes.map((dateString) =>
    parseTimeRange(dateString, appointmentDateObj),
  )

  // 鼠标按下事件处理
  const handleMouseDown = (time) => {
    setIsDragging(true)
    setSelectedTimes([time])
  }

  // 鼠标抬起事件处理
  const handleMouseUp = () => {
    setIsDragging(false)
  }

  // 鼠标进入事件处理
  const handleMouseEnter = (time) => {
    if (isDragging) {
      const start = selectedTimes[0]
      const end = time
      const newSelectedTimes: any = []

      // 生成新的选中时间段
      const [min, max] = start < end ? [start, end] : [end, start]
      const current = new Date(min)
      while (current <= max) {
        newSelectedTimes.push(new Date(current))
        current.setMinutes(current.getMinutes() + 30)
      }

      // 检查新选中的时间段是否包含已被预约的时间段
      const hasBookedTime = newSelectedTimes.some((newTime) =>
        parsedBookedTimes.some((booked) => booked.start <= newTime && booked.end > newTime),
      )

      if (!hasBookedTime) {
        setSelectedTimes(newSelectedTimes)
      }
    }
  }

  return (
    <div className={styles['time-slot-selector']} onMouseUp={handleMouseUp}>
      <div className={styles['time-labels']}>
        {timeSlots.map((slot, index) => (
          // eslint-disable-next-line react/no-array-index-key
          <div key={index} className={styles['time-label']}>
            {slot.toTimeString().slice(0, 5)}
          </div>
        ))}
      </div>
      <div className={styles['time-slots']}>
        {timeSlots.map((slot, index) => {
          const isBooked = parsedBookedTimes.some(
            (booked) => booked.start <= slot && booked.end > slot,
          )
          const isSelected = selectedTimes.some((selected) => selected.getTime() === slot.getTime())
          return (
            <div
              // eslint-disable-next-line react/no-array-index-key
              key={index}
              className={cx(styles['time-slot'], {
                [styles.booked]: isBooked,
                [styles.selected]: isSelected,
              })}
              onMouseDown={() => handleMouseDown(slot)}
              onMouseEnter={() => handleMouseEnter(slot)}
            />
          )
        })}
      </div>
    </div>
  )
}

export default TimeSlotSelector
