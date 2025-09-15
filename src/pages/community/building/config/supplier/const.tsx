/*
 * @Author: linqibin
 * @Date: 2022-04-27 16:29:30
 * @LastEditors: liuyue
 * @LastEditTime: 2022-07-07 16:16:55
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Switch } from 'antd'
import type { SupplierListType } from '@/api/community/building/config'
import { useColumn } from '@/hooks'

export function useColumns(
  onShowChange: (record: SupplierListType, checked: boolean) => void,
  onClick?: (actionType: string, record: any) => void,
) {
  const _columns = [
    {
      key: 'projectName',
      title: '项目名称',
      ellipsis: true,
    },
    {
      key: 'buildingControlProjectNumber',
      title: '楼控编号',
      ellipsis: true,
    },
    {
      key: 'buildingControlProjectName',
      title: '楼控名称',
      ellipsis: true,
    },
    {
      key: 'supplierName',
      title: '厂商名称',
      ellipsis: true,
    },
    {
      key: 'supplierProjectNumber',
      title: '厂商项目编号',
      ellipsis: true,
    },
    {
      key: 'supplierProjectName',
      title: '厂商项目名称',
      ellipsis: true,
    },
    {
      key: 'isShow',
      title: '是否显示',
      render: (is: number, record: SupplierListType) => {
        return <Switch checked={!!is} onChange={() => onShowChange(record, !is)} autoFocus={true} />
      },
    },
    {
      key: 'createTime',
      title: '创建时间',
      ellipsis: true,
    },
  ]
  const [columns] = useColumn({
    _columns,
    actions: ['init', 'edit', 'delete'],
    onClick,
    width: 180,
    fixed: 'right',
  })
  return [columns]
}
