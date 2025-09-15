/*
 * @Author: linqibin
 * @Date: 2023-02-16 17:26:10
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-17 09:26:23
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useColumn, useFilters } from '@/hooks'
// import { DeviceStatusSpan } from '@/components'
import { SubDevStatusSpan } from '@/pages/integration/common/status'

export const DeviceStatusOpt = [
  // { value: 0, label: '未激活' },
  { value: 1, label: '在线' },
  { value: 2, label: '离线' },
  { value: 3, label: '故障' },
]

export const DeviceTypeOpt = [
  { value: 0, label: '电表' },
  { value: 1, label: '水表' },
  { value: 2, label: '冷量表' },
]

export function useColumnConfig({
  onActions,
  onTypeFilter,
  onStatusFilter,
  typeVal,
  statusVal,
  typeOpt,
}: {
  onActions: (actionType: string, record: any) => void
  onTypeFilter: (v: { value: number }) => void
  onStatusFilter: (v: { value: number }) => void
  typeVal: number
  statusVal: number
  typeOpt: OptionsType[]
}) {
  const [filterColumn] = useFilters({
    _columns: [
      {
        key: 'projectName',
        title: '项目名称',
      },
      {
        key: 'clientCode',
        title: '住户编号',
      },
      {
        key: 'clientName',
        title: '住户姓名',
      },
      {
        key: 'mobile',
        title: '手机号',
      },
      {
        key: 'address',
        title: '住户地址',
      },
      {
        key: 'subCategoryName',
        title: '设备类型',
        filters: typeOpt,
        filterVal: typeVal,
        onFilter: onTypeFilter,
      },
      {
        key: 'deviceId',
        title: '设备ID',
        ellipsis: true,
      },
      {
        key: 'deviceName',
        title: '设备名称',
      },

      {
        key: 'deviceStatus',
        title: '设备状态',
        filters: DeviceStatusOpt,
        filterVal: statusVal,
        onFilter: onStatusFilter,
        render: (value: number) => <SubDevStatusSpan status={value} opt={DeviceStatusOpt} />,
      },
    ],
  })

  const [columns] = useColumn({
    _columns: filterColumn,
    fixed: 'right',
    actions: ['edit', 'delete'],
    onClick: onActions,
  })
  return [columns]
}

export const devColumns = [
  {
    key: 'deviceName',
    title: '设备名称',
  },
  {
    key: 'deviceId',
    title: '设备id',
    ellipsis: true,
  },
  {
    key: 'deviceStatus',
    title: '设备状态',
    width: 120,
    render: (text: number) => <SubDevStatusSpan status={text} opt={DeviceStatusOpt} />,
  },
]
