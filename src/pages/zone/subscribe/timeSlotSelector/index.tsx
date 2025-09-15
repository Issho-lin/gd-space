/*
 * @Author: liuyue
 * @Date: 2024-11-18 15:37:35
 * @LastEditors: liuyue
 * @LastEditTime: 2024-11-25 11:57:29
 * @Description: 会议时间选择器
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import React, { useEffect, useState } from 'react'
import styles from './index.module.less'
import cx from 'classnames'
import { message } from 'antd'

// 将时间段字符串解析为日期对象，并确保日期部分相同
const parseTimeRange = (timeRangeString, baseDate) => {
  const [start, end] = timeRangeString.split('~')
  const [startHour, startMinute] = start.split(':').map(Number)
  const [endHour, endMinute] = end.split(':').map(Number)
  return {
    start: new Date(
      baseDate.getFullYear(),
      baseDate.getMonth(),
      baseDate.getDate(),
      startHour,
      startMinute,
    ),
    end: new Date(
      baseDate.getFullYear(),
      baseDate.getMonth(),
      baseDate.getDate(),
      endHour,
      endMinute,
    ),
  }
}

const TimeSlotSelector: React.FC<{
  availableTimes: any
  bookedTimes: any
  appointmentDate: string
  selectedTimes: any[]
  setSelectedTimes: any
  startSlot: any
  setStartSlot: any
}> = ({
  availableTimes,
  bookedTimes,
  appointmentDate,
  selectedTimes,
  setSelectedTimes,
  startSlot,
  setStartSlot,
}) => {
  // 生成时间段数组，每30分钟为一个时间段
  const generateTimeSlots = (start, end) => {
    const slots: any = []
    const current = new Date(start)
    while (current < end) {
      // 不包含结束时间点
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

  // 将已预约的时间段字符串解析为日期对象
  const parsedBookedTimes = bookedTimes.map((timeRangeString) =>
    parseTimeRange(timeRangeString, appointmentDateObj),
  )

  const handleMouseDown = (time) => {
    if (!startSlot) {
      // 如果没有选择开始时间段，则将当前选择的时间段设置为开始时间段
      setStartSlot(time)
      setSelectedTimes([time])
      return
    }

    const endSlot = time
    const [minSlot, maxSlot] = startSlot < endSlot ? [startSlot, endSlot] : [endSlot, startSlot]
    // 生成从开始时间段到结束时间段的所有时间段
    const newSelectedTimes = generateTimeSlots(
      minSlot,
      new Date(maxSlot.getTime() + 30 * 60 * 1000),
    )

    // 检查新选择的时间段中是否包含已预约的时间段
    const hasBookedTime = newSelectedTimes.some((slot) =>
      parsedBookedTimes.some(({ start, end }) => start <= slot && end > slot),
    )

    if (hasBookedTime) {
      // 如果包含已预约的时间段，显示提示信息并清空选择的时间段
      message.warning('选择的时段中已有被预约时段，请重新选择')
      setSelectedTimes([])
      setStartSlot(null)
    } else {
      // 如果没有包含已预约的时间段，设置新选择的时间段
      setSelectedTimes(newSelectedTimes)
      setStartSlot(null)
    }
  }

  return (
    <div className={styles['time-slot-selector']}>
      <div className={styles['time-labels']}>
        {timeSlots.map((slot, index) => {
          const nextSlot = new Date(slot)
          nextSlot.setMinutes(nextSlot.getMinutes() + 30)
          return (
            // eslint-disable-next-line react/no-array-index-key
            <div key={index} className={styles['time-label']}>
              {`${slot.toTimeString().slice(0, 5)}~${nextSlot.toTimeString().slice(0, 5)}`}
            </div>
          )
        })}
      </div>
      <div className={styles['time-slots']}>
        {timeSlots.map((slot, index) => {
          const isBooked = parsedBookedTimes.some(({ start, end }) => start <= slot && end > slot)
          const isSelected = selectedTimes.some((selected) => selected.getTime() === slot.getTime())
          return (
            <div
              // eslint-disable-next-line react/no-array-index-key
              key={index}
              className={cx(styles['time-slot'], {
                [styles.booked]: isBooked,
                [styles.selected]: isSelected,
              })}
              onMouseDown={() => !isBooked && handleMouseDown(slot)}
            />
          )
        })}
      </div>
    </div>
  )
}

export default TimeSlotSelector
