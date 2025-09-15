/*
 * @Author: linqibin
 * @Date: 2023-03-20 15:51:23
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-17 09:25:52
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useColumn, useFilters } from '@/hooks'
import { SubDevStatusSpan } from '@/pages/integration/common/status'
import RunStatusSpan from './status'

export const dataList = [
  {
    label: '设备总数',
    value: 10,
  },
  {
    label: '在线总数',
    value: 5,
  },
  {
    label: '离线总数',
    value: 5,
  },
  {
    label: '告警设备总数',
    value: 0,
  },
]

export const DeviceStatusOpt = [
  {
    label: '在线',
    value: 1,
  },
  {
    label: '离线',
    value: 2,
  },
]

export const RunStatusOpt = [
  {
    label: '告警',
    value: 1,
  },
  {
    label: '正常',
    value: 2,
  },
]

export function useColumns({
  onDeviceStatusFilter,
  onRunStatusFilter,
  onActions,
}: {
  onDeviceStatusFilter: (v: { value: number }) => void
  onRunStatusFilter: (v: { value: number }) => void
  onActions: (type: string, record: any) => void
}) {
  const [_columns] = useFilters({
    _columns: [
      {
        key: 'deviceName',
        title: '设备名称',
      },
      {
        key: 'deviceCode',
        title: '设备编码',
      },
      {
        key: 'productName',
        title: '所属产品',
      },
      {
        key: 'address',
        title: '设备位置',
      },
      {
        key: 'onlineStatus',
        title: '设备状态',
        filters: DeviceStatusOpt,
        onFilter: onDeviceStatusFilter,
        render: (status: number) => <SubDevStatusSpan status={status} />,
      },
      {
        key: 'deviceStatus',
        title: '运行状态',
        filters: RunStatusOpt,
        onFilter: onRunStatusFilter,
        render: (status: number) => <RunStatusSpan status={status} />,
      },
      {
        key: 'createTime',
        title: '创建时间',
        sorter: true,
      },
    ],
  })

  const [columns] = useColumn({
    _columns,
    actions: ['overview', 'model'],
    fixed: 'right',
    onClick: onActions,
  })
  return [columns]
}
