/*
 * @Author: liuyue
 * @Date:   2023-06-05 17:07:14
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-12 09:22:29
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { useColumn } from '@/hooks'
import { Switch } from 'antd'

export function useColumns(
  onNumChange: (record: any, checked: number) => void,
  onClick?: (actionType: string, record: any) => void,
) {
  const _columns = [
    {
      key: 'storehouseCode',
      title: '仓库编码',
    },
    {
      key: 'storehouseName',
      title: '仓库名称',
    },
    {
      key: 'orgName',
      title: '所属主体',
    },
    {
      key: 'projectName',
      title: '适用项目',
    },
    {
      key: 'storehouseTypeName',
      title: '仓库类型',
    },
    {
      key: 'mgrTypeName',
      title: '管理类型',
    },
    {
      key: 'createTime',
      title: '创建日期',
    },
    {
      key: 'thresholdRemind',
      title: '阈值提醒',
      render: (is: number, record: any) => {
        return <Switch checked={!!is} onChange={() => onNumChange(record, is)} autoFocus={true} />
      },
    },
  ]
  const [columns] = useColumn({
    _columns,
    actions: ['delete', 'edit'],
    fixed: 'right',
    onClick,
    width: 120,
    deleteTip: (record) => {
      console.log(record)
      return `确认删除${record.storehouseName}吗?`
    },
  })
  return [columns]
}
