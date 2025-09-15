/*
 * @Author: liuyue
 * @Date: 2023-06-13 09:57:59
 * @LastEditors: liuyue
 * @LastEditTime: 2023-06-25 09:01:28
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Switch } from 'antd'

export function defaultColumns(onUpChange: (record: any, checked: boolean) => void) {
  const _columns = [
    {
      key: 'approvalFlow',
      title: '审批流名称',
      ellipsis: true,
    },
    {
      key: 'status',
      title: '状态',
      ellipsis: true,
      render: (is: string, record: any) => {
        return (
          <Switch
            checked={!!parseInt(is, 10)}
            onChange={() => onUpChange(record, !parseInt(is, 10))}
            autoFocus={true}
          />
        )
      },
    },
    {
      key: 'approvers',
      title: '审批人',
      ellipsis: true,
      render: (text: number, record: any) => {
        return text || record?.approverRoles
          ? (text ? text + ' ;  ' : '') + (record?.approverRoles || '')
          : '--'
      },
    },
  ]
  return _columns
}
