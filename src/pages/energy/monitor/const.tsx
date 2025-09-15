/*
 * @Author: linqibin
 * @Date: 2024-06-07 17:03:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-21 09:07:16
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { SubDevStatusSpan } from '@/pages/integration/common/status'
import { generateMapToOptions } from '@/utils/tool'
import { useColumn, useFilters } from '@hooks'
import dayjs from 'dayjs'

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
]

export function useColumnConfig({
  onActions,
  onDeviceStatusFilter,
  deviceStatus,
}: {
  onActions: (actionType: string, record: any) => void
  onDeviceStatusFilter: (v: { value: number }) => void
  deviceStatus: number
  // SwitchCtrler: any
}) {
  const [filterColumn] = useFilters({
    _columns: [
      {
        key: 'deviceName',
        title: '表名称',
        ellipsis: true,
      },
      {
        key: 'deviceCode',
        title: '设备编码',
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
        filters: deviceOptions,
        filterVal: deviceStatus,
        onFilter: onDeviceStatusFilter,
      },
      {
        key: 'degrees',
        title: '最近读数',
      },
      {
        key: 'meterReadingTime',
        title: '最近抄表时间',
        ellipsis: true,
        render: (v: string) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
      },
      {
        key: 'meterReadingType',
        title: '抄表类型',
      },
    ],
  })

  const [columns] = useColumn({
    _columns: filterColumn,
    fixed: 'right',
    actions: ['detail'],
    onClick: onActions,
  })
  return [columns]
}

export const DEVICE_TYPE_MAP = new Map([
  ['power_smart_meter', '智能电表'],
  ['water_smart_water_meter', '智能水表'],
])

export const DEVICE_TYPE_OPTIONS = generateMapToOptions(DEVICE_TYPE_MAP)
