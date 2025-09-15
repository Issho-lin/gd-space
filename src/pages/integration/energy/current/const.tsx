/*
 * @Author: liuyue
 * @Date: 2023-02-14 16:10:37
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-16 15:54:27
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import dayjs from 'dayjs'
import { SubDevStatusSpan } from '../../common/status'

export const deviceOptions = [
  {
    value: 0,
    label: '未激活',
  },
  {
    value: 1,
    label: '在线',
  },
  {
    value: 2,
    label: '离线',
  },
  {
    value: 3,
    label: '故障',
  },
]

export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
  },
  {
    key: 'deviceName',
    title: '设备名称',
  },
  {
    key: 'deviceId',
    title: '设备编码',
    ellipsis: true,
  },
  {
    key: 'clientName',
    title: '用户姓名',
  },
  {
    key: 'address',
    title: '用户地址',
  },
  {
    key: 'degrees',
    title: '仪表数据',
  },
  {
    key: 'meterReadingTime',
    title: '抄表时间',
    render: (v: string) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
  },
  {
    key: 'deviceStatus',
    title: '仪表状态',
    render: (value: number) => <SubDevStatusSpan status={value} opt={deviceOptions} />,
  },
]

export const deviceTypeOptions = [
  {
    label: '智能电表',
    value: 'power_smart_meter',
  },
  {
    label: '智能水表',
    value: 'water_smart_water_meter',
  },
  {
    label: '冷量表',
    value: 'cold_gauge',
  },
]
