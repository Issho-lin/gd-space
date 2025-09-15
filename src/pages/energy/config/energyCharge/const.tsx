/*
 * @Author: linqibin
 * @Date: 2024-09-06 17:25:45
 * @LastEditors: linqibin
 * @LastEditTime: 2025-01-20 16:25:26
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export const peakFlatValleyOp = [
  {
    label: '峰期',
    value: 1,
  },
  {
    label: '谷期',
    value: 2,
  },
  {
    label: '平期',
    value: 3,
  },
]

export const periodOption = [
  { label: '每天', value: 1, disable: false },
  { label: '周一到周五', value: 2, disable: false },
  { label: '自定义', value: 3, disable: false },
]

export const timePeriodOption = [
  { label: '周一', value: 1 },
  { label: '周二', value: 2 },
  { label: '周三', value: 3 },
  { label: '周四', value: 4 },
  { label: '周五', value: 5 },
  { label: '周六', value: 6 },
  { label: '周日', value: 7 },
]

export const _column = [
  {
    key: 'energyTypeName',
    title: '能源类型',
    ellipsis: true,
  },
  {
    key: 'peakFlatValley',
    title: '峰平谷标识',
    render: (text: number) => {
      return peakFlatValleyOp?.find((v) => v.value === text)?.label
    },
    ellipsis: true,
  },
  {
    key: 'timePeriodName',
    title: '时段名称',
    ellipsis: true,
  },
  {
    key: 'statisticalPeriod',
    title: '统计周期',
    ellipsis: true,
    render: (text: number, record: any) => {
      return text === 1
        ? '每天'
        : text === 2
        ? '周一到周五'
        : record?.customDays
            ?.split(',')
            ?.map((item) => timePeriodOption?.find((v) => v.value === parseInt(item, 10))?.label)
            ?.join(',')
    },
  },
  {
    key: 'statisticalTimePeriod',
    title: '统计时段',
    ellipsis: true,
    render: (text: string, record: any) => {
      if (record?.timePeriodFlag === 1) {
        return '全天'
      }
      if (!text) {
        return ''
      }
      return text
        .split(',')
        .map((item) =>
          item
            .split('-')
            .map((o, i) => {
              if (i === 0) {
                return `${o}:00`
              } else {
                return `${o}:59`
              }
            })
            .join('~'),
        )
        .join('，')
    },
  },
  {
    key: 'timePeriodPrice',
    title: '单价',
    ellipsis: true,
  },
]
