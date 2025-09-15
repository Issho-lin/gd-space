/*
 * @Author: liuyue
 * @Date:   2023-06-05 17:07:14
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-12 09:20:15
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
      key: 'unitName',
      title: '计量单位名称',
    },
    {
      key: 'allowDecimal',
      title: '允许小数',
      render: (is: number, record: any) => {
        return <Switch checked={!is} onChange={() => onNumChange(record, is)} autoFocus={true} />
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
      return `确认删除${record.unitName}吗?`
    },
  })
  return [columns]
}
