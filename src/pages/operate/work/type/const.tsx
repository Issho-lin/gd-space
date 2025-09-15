/*
 * @Author: liuyue
 * @Date: 2023-04-07 14:46:50
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-17 16:50:44
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { useColumn } from '@/hooks'
import { Switch } from 'antd'
import dayjs from 'dayjs'

export const detailData = [
  {
    key: 1,
    field: 'TEXT',
    label: '事件名称',
    name: 'projectName',
  },
  {
    key: 2,
    field: 'TEXT',
    label: '时间',
    name: 'deviceName',
  },
  {
    key: 3,
    field: 'TEXT',
    label: '设备名称',
    name: 'deviceId',
  },
  {
    key: 4,
    field: 'TEXT',
    label: 'MAC地址',
    name: 'position',
  },
  {
    key: 5,
    field: 'TEXT',
    label: '事件图片',
    name: 'supplierName',
  },
]

export function useColumns(
  onUpChange: (record: any, checked: boolean) => void,
  onClick?: (actionType: string, record: any) => void,
) {
  const _columns = [
    {
      key: 'typeCode',
      title: '工单类型编码',
      ellipsis: true,
    },
    {
      key: 'typeName',
      title: '工单类型名称',
      ellipsis: true,
    },
    {
      key: 'typeDesc',
      title: '工单说明',
      ellipsis: true,
    },
    {
      key: 'enableFlag',
      title: '是否启用',
      render: (is: number, record: any) => {
        return <Switch checked={!!is} onChange={() => onUpChange(record, !is)} autoFocus={true} />
      },
    },
    {
      key: 'updateTime',
      title: '修改时间',
      ellipsis: true,
      render: (v: number) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
    },
  ]
  const [columns] = useColumn({
    _columns,
    actions: ['edit', 'delete'],
    onClick,
    width: 110,
    fixed: 'right',
    disabled: (type, record: any) => {
      return record.allowDelete === 0
    },
  })
  return [columns]
}
