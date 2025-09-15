/*
 * @Author: linqibin
 * @Date: 2023-11-30 09:22:14
 * @LastEditors: linqibin
 * @LastEditTime: 2023-12-07 11:43:25
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { alarmLevelOptions } from '@/pages/operate/alarmCenter/list/const'
import dayjs from 'dayjs'

export const _alarmColumns = [
  {
    key: 'name',
    title: '告警名称',
  },
  {
    key: 'alarmTypeName',
    title: '告警类型',
  },
  {
    key: 'content',
    title: '告警内容',
    ellipsis: true,
  },
  {
    key: 'alarmLevel',
    title: '告警等级',
    render: (text: string) => {
      return typeof text !== 'string' ? (
        '--'
      ) : (
        <span>{alarmLevelOptions.find((item) => item.value === text)?.label ?? '--'}</span>
      )
    },
  },
  {
    key: 'alarmTime',
    title: '告警时间',
    render: (v: string) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
  },
  {
    key: 'statusName',
    title: '消警状态',
  },
  {
    key: 'dealTime',
    title: '恢复时间',
    render: (v: string) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
  },
]

export const powerColumns = [
  {
    key: '1',
    title: '数据时间',
  },
  {
    key: '2',
    title: 'AC线电压（V）',
  },
  {
    key: '3',
    title: 'BC线电压（V）',
  },
  {
    key: '4',
    title: 'AB线电压（V）',
  },
  {
    key: '5',
    title: 'A相电流（A）',
  },
  {
    key: '6',
    title: 'B相电流（A）',
  },
  {
    key: '7',
    title: 'C相电流（A）',
  },
  {
    key: '8',
    title: '有功功率（KW）',
  },
  {
    key: '9',
    title: '无功功率（Kvar）',
  },
  {
    key: '10',
    title: '视在功率（kva）',
  },
  {
    key: '11',
    title: '功率因素',
  },
  {
    key: '12',
    title: '有功电能（kw-h）',
  },
]

export const deviceColumns = {
  power_transformation_distribution: powerColumns,
}
