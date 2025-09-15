/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:37:32
 * @LastEditors: linqibin
 * @LastEditTime: 2023-11-21 10:42:47
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import dayjs from 'dayjs'
import { SubDevStatusSpan } from '../../common/status'

export const deviceOptions = [
  // {
  //   value: 0,
  //   label: '未激活',
  // },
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

export const _columns1 = [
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
    title: '住户姓名',
  },
  {
    key: 'address',
    title: '住户地址',
  },
  {
    key: 'usedDegrees',
    title: '用量',
  },
  {
    key: 'deviceStatus',
    title: '设备状态',
    render: (value: number) => <SubDevStatusSpan status={value} opt={deviceOptions} />,
  },
  {
    key: 'timeRange',
    title: '时间范围',
    ellipsis: true,
  },
]

export const textData = [
  {
    projectName: '测试项目1',
    2: '2号线空调总电量',
    3: '1212121',
    4: '4818.87',
    5: '2022-12-14 07:22:20',
    6: 'admin',
    7: '手动抄表',
    timePeriod: {
      '2022/08-09': 2818.87,
      '2022/08-10': 2,
      '2022/08-11': 518.87,
      '2022/08-12': 4,
      '2022/08-13': 5,
    },
  },
  {
    projectName: '测试项目2',
    2: '2号线空调总电量',
    3: '1212121',
    4: '4818.87',
    5: '2022-12-14 07:22:20',
    6: 'admin',
    7: '手动抄表',
    timePeriod: {
      '2022/08-09': 4,
      '2022/08-10': 5,
      '2022/08-11': 6,
      '2022/08-12': 4,
      '2022/08-13': 9,
    },
  },
]

export const DetailTop = [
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
    key: 'usedDegrees',
    title: '用量',
  },
  {
    key: 'clientName',
    title: '用户姓名',
  },
  {
    key: 'address',
    title: '用户地址',
    ellipsis: true,
  },
  {
    key: 'deviceStatus',
    title: '仪表状态',
    render: (value: number) => <SubDevStatusSpan status={value} opt={deviceOptions} />,
  },
]

export const DetailMain = [
  {
    title: '抄表时间',
    key: 'meterReadingTime',
    render: (v: number) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
  },
  {
    key: 'degrees',
    title: '读数',
  },
  {
    key: 'usedDegrees',
    title: '用量',
  },
  // {
  //   title: '时段1',
  //   children: [
  //     {
  //       title: '读数',
  //       key: '7',
  //     },
  //     {
  //       title: '用量',
  //       key: '8',
  //     },
  //   ],
  // },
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
