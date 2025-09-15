/*
 * @Author: linqibin
 * @Date: 2024-08-13 17:13:36
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-06 14:20:57
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import dayjs from 'dayjs'
import { type METER_TYPE, METER_TYPE_MAP } from '../plan/const'
import { generateMapToOptions } from '@/utils/tool'
import { Badge } from 'antd'
import StatusSpan from './status'

export const TASK_STATUS_MAP = new Map([
  [0, '未开始'],
  [1, '进行中'],
  [2, '已完成'],
  [3, '逾期未完成'],
  [4, '逾期已完成'],
])

export const CHECK_STATUS_MAP = new Map([
  [1, '待审核'],
  [2, '已通过'],
  [3, '已驳回'],
  [4, '待提交'],
])

export const CHECK_STATUS_BADGE_MAP = new Map([
  [1, 'processing'],
  [2, 'success'],
  [3, 'error'],
  [4, 'warning'],
])

export const _columns = [
  { key: 'planName', title: '计划名称', ellipsis: true },
  {
    key: 'planMeterTime',
    title: '计划抄表时间',
    // render: (v: string) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
  },
  { key: 'planCode', title: '计划编码', ellipsis: true },
  { key: 'taskStatus', title: '任务状态', render: (v: number) => <StatusSpan value={v} /> },
  {
    key: 'checkStatus',
    title: '审核状态',
    render: (v: number) => (
      <Badge text={CHECK_STATUS_MAP.get(v)} status={CHECK_STATUS_BADGE_MAP.get(v) as any} />
    ),
  },
]

export const planInfoColumns = [
  { key: 'planName', title: '计划名称', span: 12 },
  { key: 'planCode', title: '计划编号', span: 12 },
  {
    key: 'meterType',
    title: '表具类型',
    span: 12,
    render: (v: METER_TYPE) => METER_TYPE_MAP.get(v),
  },
  { key: 'meterAmount', title: '表具数量', span: 12 },
  {
    key: 'planMeterTime',
    title: '计划抄表时间',
    span: 24,
    // render: (v: string) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
  },
]

export const meterTaskColumns = [
  { key: 'deviceCode', title: '设备编码' },
  { key: 'deviceName', title: '表名称' },
  { key: 'position', title: '空间位置' },
  {
    key: 'lastMeterReadingTime',
    title: '上期抄表时间',
    render: (v: string) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
  },
  { key: 'previousReading', title: '上期读数' },
  { key: 'currentReading', title: '本期读数' },
  { key: 'dosage', title: '用量' },
  {
    key: 'currentMeterReadingTime',
    title: '本期抄表时间',
    render: (v: string) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
  },
  { key: 'taskHandler', title: '抄表人' },
]

export enum APPROVE_RST {
  RESOLVE = 'resolve',
  REJECT = 'reject',
}

export const APPROVE_RST_MAP = new Map([
  [APPROVE_RST.RESOLVE, '通过'],
  [APPROVE_RST.REJECT, '驳回'],
])

export const APPROVE_RST_OPTIONS = generateMapToOptions(APPROVE_RST_MAP)
