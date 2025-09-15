/*
 * @Author: linqibin
 * @Date: 2024-11-06 08:59:19
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-18 10:02:45
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { ResMeetingRoomPages } from '@/api/zone/meetingRoom'
import { generateMapToOptions } from '@/utils/tool'
import { PreviewImg } from '@components'
import { Space, Tag } from 'antd'

export const BOOKING_LIMIT_TYPE = new Map([
  ['DAY', '每日'],
  ['WEEK', '每周'],
  ['MONTH', '每月'],
])

export const BOOKING_DURATION_TYPE = new Map([
  ['LESSOREQUAL', '小于等于'],
  ['LESS', '小于'],
  ['EQUAL', '等于'],
  ['GREATER', '大于'],
])

export const infoColumns = [
  { key: 'roomTypeName', title: '会议室类型' },
  { key: 'roomName', title: '会议室名称' },
  {
    key: 'roomDeviceNames',
    title: '会议室设备',
    render: (v: string[]) => (
      <Space>
        {v?.map((item, i) => (
          // eslint-disable-next-line react/no-array-index-key
          <Tag key={i}>{item}</Tag>
        ))}
      </Space>
    ),
  },
  { key: 'seatingCapacity', title: '容纳人数' },
  {
    key: 'thumbnailUrl',
    title: '缩略图',
    render: (v: string, _record: any, imagePath: string) => <PreviewImg src={imagePath + v} />,
  },
  { key: 'bookingInformation', title: '预定须知' },
]

export const strategyColumns = [
  {
    key: 'bookingLimitType',
    title: '预定次数限制',
    render: (v: string, record: ResMeetingRoomPages) =>
      `${BOOKING_LIMIT_TYPE.get(v)}${record.bookingLimit}次`,
  },
  {
    key: 'bookingDurationLimitType',
    title: '预定时长限制',
    render: (v: string, record: ResMeetingRoomPages) =>
      `${BOOKING_LIMIT_TYPE.get(v)}${record.bookingDuration}小时`,
  },
  {
    key: 'singleBookingDurationType',
    title: '单次预定时长',
    span: 24,
    render: (v: string, record: ResMeetingRoomPages) =>
      `${BOOKING_DURATION_TYPE.get(v)}${record.singleBookingDuration}小时`,
  },
  // { key: '4', title: '可用时段' },
]

export const BOOKING_LIMIT_TYPE_OPTIONS = generateMapToOptions(BOOKING_LIMIT_TYPE)
export const BOOKING_DURATION_TYPE_OPTIONS = generateMapToOptions(BOOKING_DURATION_TYPE)
