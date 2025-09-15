/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:37:32
 * @LastEditors: linqibin
 * @LastEditTime: 2025-06-03 15:40:18
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { useColumn, useFilters } from '@/hooks'
import { SubDevStatusSpan } from '@/pages/integration/common/status'
import ValidStatusSpan from '@/pages/integration/elevator/alarm/valid'
import { Switch } from 'antd'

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
  // {
  //   value: 3,
  //   label: '告警',
  // },
]

export const runOptions = [
  {
    value: 0,
    label: '关闭',
  },
  {
    value: 1,
    label: '运行',
  },
  {
    value: 2,
    label: '告警',
  },
]

export function useColumnConfig({
  onActions,
  onDeviceStatusFilter,
  onRunStatusFilter,
  deviceStatus,
  runStatus,
  // SwitchCtrler,
  hasCtrl,
  hasSwitch,
  onSwitch,
}: {
  onActions: (actionType: string, record: any) => void
  onDeviceStatusFilter: (v: { value: number }) => void
  onRunStatusFilter: (v: { value: number }) => void
  deviceStatus: number
  runStatus: number
  // SwitchCtrler: any
  hasCtrl: boolean
  hasSwitch: boolean
  onSwitch?: (v: boolean, record: any) => void
}) {
  const [filterColumn] = useFilters({
    _columns: [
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
        key: 'productName',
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
        filters: deviceOptions,
        filterVal: deviceStatus,
        onFilter: onDeviceStatusFilter,
      },
      {
        key: 'runStatus',
        title: '运行状态',
        ellipsis: true,
        render: (text: number) => <ValidStatusSpan status={text} options={runOptions} />,
        filters: runOptions,
        filterVal: runStatus,
        onFilter: onRunStatusFilter,
      },
      {
        key: 'createTime',
        title: '添加时间',
        ellipsis: true,
      },
    ],
  })

  const [columns] = useColumn({
    // _columns: [...filterColumn, ...SwitchCtrler],
    _columns: filterColumn,
    fixed: 'right',
    //actions: ['edit', 'delete'],
    actions: ['detail']
      .concat(hasCtrl ? ['control'] : [])
      .concat(hasSwitch ? ['switch'] : []) as any,
    onClick: onActions,
    width: 140,
    renderCustom: {
      switch: (record: any) => {
        if (typeof record.runStatus === 'number') {
          return (
            <Switch
              checkedChildren="开"
              unCheckedChildren="关"
              value={!!record.runStatus}
              onChange={(v) => onSwitch?.(v, record)}
            />
          )
        }
        return null
      },
    },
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
  },
  {
    key: 'deviceStatus',
    title: '设备状态',
  },
]

export const deviceInfoFormData = [
  {
    key: 8,
    field: 'TEXT',
    name: 'projectName',
    label: '所属项目',
  },
  {
    key: 9,
    field: 'TEXT',
    name: 'productName',
    label: '所属产品',
  },
  {
    key: 10,
    field: 'TEXT',
    name: 'buildingName',
    label: '所属楼栋',
  },
  {
    key: 11,
    field: 'TEXT',
    name: 'floorName',
    label: '所属楼层',
  },
  {
    key: 13,
    field: 'SELECT',
    name: 'buildingId',
    label: '所属楼栋',
  },
  {
    key: 14,
    field: 'SELECT',
    name: 'floorId',
    label: '所属楼层',
  },
  {
    key: 1,
    field: 'TEXT',
    name: 'deviceName',
    label: '设备名称',
  },
  {
    key: 2,
    field: 'TEXT',
    name: 'deviceId',
    label: '设备ID',
  },
  {
    key: 3,
    field: 'TEXT',
    name: 'deviceMac',
    label: '设备MAC',
  },
  {
    key: 12,
    field: 'TEXT',
    name: 'position',
    label: '设备位置',
  },
  {
    key: 4,
    field: 'TEXT',
    name: 'deviceIp',
    label: '设备IP',
  },
  {
    key: 5,
    field: 'TEXT',
    name: 'deviceSn',
    label: '设备SN',
  },
  {
    key: 6,
    field: 'TEXT',
    name: 'subnetMask',
    label: '子网掩码',
  },
  {
    key: 7,
    field: 'TEXT',
    name: 'dnsServer',
    label: 'DNS服务',
  },
  {
    key: 15,
    field: 'TEXT',
    name: 'deviceCode',
    label: 'iot设备名称',
  },
]
