/*
 * @Author: linqibin
 * @Date: 2025-06-03 14:58:41
 * @LastEditors: linqibin
 * @LastEditTime: 2025-06-03 15:00:40
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { SubDevStatusSpan } from '@/pages/integration/common/status'
import ValidStatusSpan from '@/pages/integration/elevator/alarm/valid'
import { deviceOptions, runOptions } from '@/pages/integration/elevator/device/const'

export const _columns = [
  {
    key: 'deviceName',
    title: '设备名称',
    ellipsis: true,
  },
  {
    key: 'deviceId',
    title: '设备编码',
    ellipsis: true,
  },
  {
    key: 'subCategoryName',
    title: '所属产品',
    ellipsis: true,
  },
  {
    key: 'position',
    title: '空间位置',
    ellipsis: true,
  },
  {
    key: 'deviceStatus',
    title: '设备状态',
    ellipsis: true,
    render: (value: number) => <SubDevStatusSpan status={value} opt={deviceOptions} />,
  },
  {
    key: 'runStatus',
    title: '运行状态',
    ellipsis: true,
    render: (text: number) => <ValidStatusSpan status={text} options={runOptions} />,
  },
  {
    key: 'createTime',
    title: '添加时间',
    ellipsis: true,
  },
]
