/*
 * @Author: linqibin
 * @Date: 2023-01-06 16:37:32
 * @LastEditors: linqibin
 * @LastEditTime: 2023-01-12 16:46:30
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { HandleStatus } from './status'

export const HandleStatusOpt = [
  {
    label: '待处理',
    value: 1,
  },
  {
    label: '已处理',
    value: 2,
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
    key: 'alarmLocation',
    title: '报警位置',
  },
  {
    key: 'alarmTypeName',
    title: '报警类型',
  },
  {
    key: 'alarmDesc',
    title: '报警描述',
  },
  {
    key: 'alarmTime',
    title: '报警时间',
  },
  {
    key: 'handlingStatus',
    title: '处理状态',
    render: (status: number) => <HandleStatus value={status} />,
  },
]
