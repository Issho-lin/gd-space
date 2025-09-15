/*
 * @Author: linqibin
 * @Date: 2024-08-23 15:56:48
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-29 09:21:21
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { generateMapToOptions } from '@/utils/tool'
import { Checkbox, Col, Row } from 'antd'

export enum METER_TYPE {
  ELECTRICITY = 'power_smart_meter',
  WATER = 'water_smart_water_meter',
  GAS = 'gas_meter',
}

export const METER_TYPE_MAP = new Map([
  [METER_TYPE.WATER, '水表'],
  [METER_TYPE.ELECTRICITY, '电表'],
  [METER_TYPE.GAS, '燃气表'],
])

export const METER_TYPE_OPTIONS = generateMapToOptions(METER_TYPE_MAP)

export const TYPE_IN_ITEMS_MAP = new Map([
  ['currentReadingRequired', '当前读数'],
  ['previousReadingRequired', '上期读数'],
  ['dosageRequired', '用量'],
  ['meterReadingTimeRequired', '抄表时间'],
])

export const TYPE_IN_ITEMS = generateMapToOptions(TYPE_IN_ITEMS_MAP)

export const DATE_CYCLE_TYPE = new Map([
  ['day', '按天'],
  ['week', '按周'],
  ['month', '按月'],
])

export const DATE_CYCLE_TYPE_OPTIONS = generateMapToOptions(DATE_CYCLE_TYPE)

export const WEEK_DAY_MAP = new Map([
  ['MONDAY', '周一'],
  ['TUESDAY', '周二'],
  ['WEDNESDAY', '周三'],
  ['THURSDAY', '周四'],
  ['FRIDAY', '周五'],
  ['SATURDAY', '周六'],
  ['SUNDAY', '周日'],
])

export const WEEK_DAY_OPTIONS = generateMapToOptions(WEEK_DAY_MAP)

export const EXPIRATION_REMINDER_TIME_MAP = new Map([
  ['00:00', '00:00'],
  ['06:00', '06:00'],
  ['12:00', '12:00'],
  ['18:00', '18:00'],
  ['22:00', '22:00'],
])

export const EXPIRATION_REMINDER_TIME_OPTIONS = generateMapToOptions(EXPIRATION_REMINDER_TIME_MAP)

export const _columns = [
  { key: 'planName', title: '计划名称', ellipsis: true },
  { key: 'meterType', title: '表具类型', render: (v: METER_TYPE) => METER_TYPE_MAP.get(v) ?? '--' },
  { key: 'meterIds', title: '表具数量', render: (v: string) => (!v ? 0 : v.split(',').length) },
  { key: 'effectiveCycle', title: '生效周期' },
  {
    key: 'executeCycle',
    title: '执行周期',
    render: (v: string, record: any) => {
      if (record.executeCycle === 'month') {
        return `${DATE_CYCLE_TYPE.get(v)}，每月${record.cycleDimension}号`
      }
      if (record.executeCycle === 'week') {
        return `${DATE_CYCLE_TYPE.get(v)}，${WEEK_DAY_MAP.get(record.cycleDimension)}`
      }
      return DATE_CYCLE_TYPE.get(v)
    },
  },
  { key: 'executeTime', title: '执行时段' },
]

export const detailColumns = [
  { key: 'planName', title: '计划名称' },
  { key: 'meterType', title: '表具类型', render: (v: METER_TYPE) => METER_TYPE_MAP.get(v) ?? '--' },
  { key: 'meterNameList', title: '选择表具', render: (v: string[]) => (v ? v.join(',') : '--') },
  {
    key: 'items',
    title: '录入指标',
    render: (_, record: any) => {
      return (
        <Row style={{ paddingTop: 4, paddingLeft: 10 }}>
          {TYPE_IN_ITEMS.map((item) => (
            <Col key={item.value} span={12}>
              <label style={{ display: 'inline-block', width: 70 }}>{item.label}</label>
              <Checkbox checked={record?.[item.value]} value={item.value}>
                必输
              </Checkbox>
            </Col>
          ))}
        </Row>
      )
    },
  },
  {
    key: 'executeCycle',
    title: '执行周期',
    render: (v: string, record: any) => {
      if (!record) {
        return '--'
      }
      if (record.executeCycle === 'month') {
        return `${DATE_CYCLE_TYPE.get(v)}，每月${record.cycleDimension}号`
      }
      if (record.executeCycle === 'week') {
        return `${DATE_CYCLE_TYPE.get(v)}，${WEEK_DAY_MAP.get(record.cycleDimension)}`
      }
      return DATE_CYCLE_TYPE.get(v)
    },
  },
  { key: 'effectiveCycle', title: '生效周期' },
  { key: 'executeTime', title: '执行时间' },
]

export const MONDAYS = new Array(31).fill(0).map((_, idx) => `${idx + 1}`)
