/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:37:32
 * @LastEditors: liuyue
 * @LastEditTime: 2023-03-20 17:46:44
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { useColumn } from '@/hooks'
import { SubDevStatusSpan } from '@/pages/integration/common/status'
import { Switch } from 'antd'

export function useColumns(
  onShowChange: (record: any, checked: boolean) => void,
  onClick?: (actionType: string, record: any) => void,
) {
  const _columns = [
    {
      key: 'indexName',
      title: '统计指标',
    },
    {
      key: 'deviceName',
      title: '统计设备',
      ellipsis: true,
    },
    {
      key: 'runningFlag',
      title: '运行显示',
      render: (text: number, record: any) => (
        <Switch
          className="action-switch"
          checkedChildren="开"
          unCheckedChildren="关"
          checked={!!text}
          onChange={(checked) => onShowChange(record, checked)}
        />
      ),
    },
    {
      key: 'sort',
      title: '排序',
    },
    {
      key: 'createTime',
      title: '添加时间',
    },
  ]
  const [columns] = useColumn({
    _columns,
    actions: ['edit', 'delete'],
    onClick,
    width: 100,
    fixed: 'right',
    disabled: (item, record: any) => {
      return record.defaultFlag === 1 && item === 'delete'
    },
  })
  return [columns]
}

export const DeviceStatusOpt = [
  {
    label: '未激活',
    value: 0,
  },
  {
    label: '在线',
    value: 1,
  },
  {
    label: '离线',
    value: 2,
  },
  {
    label: '故障',
    value: 3,
  },
]

export const addColumns = [
  {
    key: 'deviceName',
    title: '设备名称',
    ellipsis: true,
  },
  {
    key: 'deviceId',
    title: '设备id',
    ellipsis: true,
  },
  {
    key: 'deviceStatus',
    title: '设备状态',
    ellipsis: true,
    render: (text: number) => <SubDevStatusSpan status={text} opt={DeviceStatusOpt} />,
  },
]
