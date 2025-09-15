/*
 * @Author: linqibin
 * @Date: 2022-03-07 15:13:11
 * @LastEditors: linqibin
 * @LastEditTime: 2022-10-17 14:39:17
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo } from 'react'
import dayjs from 'dayjs'
// import 'dayjs/plugin/quarterOfYear'

export function getBaseUnit(base: number) {
  switch (base) {
    case 0:
      return 'day'
    case 1:
      return 'month'
    case 2:
      return 'quarter'
    case 3:
      return 'halfYear'
    case 4:
      return 'year'

    default:
      break
  }
}

export function toMonths(base: number) {
  switch (base) {
    case 1:
      return 1
    case 2:
      return 3
    case 3:
      return 6
    case 4:
      return 12
    default:
      return 0
  }
}

export function toDays(base: number) {
  switch (base) {
    case 1:
      return 30
    case 2:
      return 90
    case 3:
      return 180
    case 4:
      return 365
    default:
      return 1
  }
}

export function useEndTime({
  startTime,
  packageBase,
  packageCycle,
  quantity,
}: {
  startTime: string
  packageBase?: number
  packageCycle?: number
  quantity?: number
}) {
  const endTime = useMemo(() => {
    if (
      !startTime ||
      typeof packageBase !== 'number' ||
      typeof packageCycle !== 'number' ||
      !quantity
    ) {
      return '--'
    }

    if (packageBase === 0) {
      // 天
      if (packageCycle === 0) {
        // 自然周期，从今天开始算
        return dayjs(startTime)
          .add(quantity - 1, 'day')
          .format('YYYY/MM/DD')
      }
      // 非自然周期，从明天开始算
      return dayjs(startTime).add(quantity, 'day').format('YYYY/MM/DD')
    }
    // 自然周期，当月有效，结束时间为当月最后一天
    if (packageCycle === 0) {
      return (
        dayjs(startTime)
          .date(1)
          .add(toMonths(packageBase) * quantity, 'month')
          // 不包含最后一天
          .subtract(1, 'day')
          .format('YYYY/MM/DD')
      )
    }
    // 非自然周期，一个月按30天算，一个季度90天，半年180天，一年365天
    return (
      dayjs(startTime)
        // .add(toDays(packageBase) * quantity, 'day')
        .add(toMonths(packageBase) * quantity, 'month')
        //不包含最后一天
        .subtract(1, 'day')
        .format('YYYY/MM/DD')
    )
  }, [packageBase, quantity, packageCycle, startTime])
  return [endTime]
}
