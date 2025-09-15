/*
 * @Author: linqibin
 * @Date: 2024-11-06 10:41:51
 * @LastEditors: liuyue
 * @LastEditTime: 2024-11-25 14:36:32
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { ResMeetingRoomRecordPages } from '@/api/zone/meetingRoom'
import { encryptionTel } from '@/utils/format'
import { generateMapToOptions } from '@/utils/tool'
import { Badge } from 'antd'

export enum APPROVE_STATUS {
  WAITING = 1,
  PASSED = 2,
  REJECTED = 3,
  CANCELED = 4,
}

export const APPROVE_STATUS_MAP = new Map([
  [APPROVE_STATUS.WAITING, '待审核'],
  [APPROVE_STATUS.PASSED, '审核通过'],
  [APPROVE_STATUS.REJECTED, '已驳回'],
  [APPROVE_STATUS.CANCELED, '已取消'],
])

export const APPROVAL_STATUS_BADGE_MAP = new Map([
  [APPROVE_STATUS.WAITING, 'processing'],
  [APPROVE_STATUS.PASSED, 'success'],
  [APPROVE_STATUS.REJECTED, 'error'],
  [APPROVE_STATUS.CANCELED, 'default'],
])

export const APPROVE_STATUS_OPTIONS = generateMapToOptions(APPROVE_STATUS_MAP)

export const _columns = [
  { key: 'roomTypeName', title: '会议室类型', ellipsis: true },
  { key: 'meetingRoomName', title: '会议室名称', ellipsis: true },
  { key: 'creator', title: '预约人姓名', ellipsis: true },
  { key: 'telephone', title: '预约人手机号', render: (v: string) => encryptionTel(v) },
  {
    key: 'appointmentDate',
    title: '预约时间',
    render: (v: string, record: ResMeetingRoomRecordPages) => v + '  ' + record.appointmentTime,
  },
  {
    key: 'approveStatus',
    title: '状态',
    render: (v: number) => (
      <Badge text={APPROVE_STATUS_MAP.get(v)} status={APPROVAL_STATUS_BADGE_MAP.get(v) as any} />
    ),
  },
]

export const detailColumns = [
  { key: 'roomTypeName', title: '会议室类型' },
  { key: 'meetingRoomName', title: '会议室名称' },
  { key: 'creator', title: '预约人姓名' },
  { key: 'telephone', title: '预约人手机号' },
  {
    key: 'appointmentDate',
    title: '预约时间',
    span: 24,
    render: (v: string, record: ResMeetingRoomRecordPages) => v + '  ' + record.appointmentTime,
  },
]
