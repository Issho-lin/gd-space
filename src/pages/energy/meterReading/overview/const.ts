/*
 * @Author: linqibin
 * @Date: 2024-08-27 19:39:12
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-29 11:45:06
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { generateMapToOptions } from '@/utils/tool'

export const statisData = [
  { label: '表具总数', value: 1240 },
  { label: '电表数量', value: 78 },
  { label: '水表数量', value: 29 },
  { label: '告警数量', value: 26 },
]

export const DATE_TYPE_OPTIONS = [
  { label: '按月', value: 'MONTH' },
  { label: '按年', value: 'YEAR' },
]

export enum METER_TYPE {
  ELECTRICITY = 'power_smart_meter',
  WATER = 'water_smart_water_meter',
  GAS = 'gas_meter',
}

export const METER_TYPE_MAP = new Map([
  [METER_TYPE.ELECTRICITY, '电'],
  [METER_TYPE.WATER, '水'],
  [METER_TYPE.GAS, '气'],
])

export const METER_TYPE_OPTIONS = generateMapToOptions(METER_TYPE_MAP)
