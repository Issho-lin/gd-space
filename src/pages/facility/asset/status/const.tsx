/*
 * @Author: liuyue
 * @Date: 2023-04-12 16:54:10
 * @LastEditors: liuyue
 * @LastEditTime: 2023-06-25 16:39:52
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Radio, Switch } from 'antd'

export const statusGroupOp = [
  {
    label: '使用中',
    value: 'INUSE',
  },
  {
    label: '未使用',
    value: 'UNUSED',
  },
  {
    label: '不需用',
    value: 'DONT',
  },
]

export function defaultColumns(onUpChange: (record: any, checked: boolean) => void) {
  const _columns = [
    {
      key: 'number',
      title: '编码',
      ellipsis: true,
      editable: false,
    },
    {
      key: 'assetStatus',
      title: '资产状态',
      ellipsis: true,
      editable: true,
    },
    {
      key: 'statusGroup',
      title: '状态组',
      ellipsis: true,
      editable: true,
    },
    {
      key: 'enableStatus',
      title: '启用状态',
      ellipsis: true,
      editable: false,
      render: (is: number, record: any) => {
        return <Switch checked={!!is} onChange={() => onUpChange(record, !is)} autoFocus={true} />
      },
    },
  ]
  return _columns
}

export function configColumns(
  onConfigUpChange: (record: any, checked: boolean) => void,
  onIsRequiredChange: (record: any, e: any) => void,
) {
  const _columns = [
    {
      key: 'fieldType',
      title: '类型',
      ellipsis: true,
      render: (text: string) => {
        return text === 'ENDTIME' ? '停用截止日期' : '备注'
      },
    },
    {
      key: 'isRequired',
      title: '属性',
      ellipsis: true,
      render: (is: number, record: any) => {
        return (
          <Radio.Group value={is} onChange={(e) => onIsRequiredChange(record, e)}>
            <Radio value={1}>必填</Radio>
            <Radio value={0}>非必填</Radio>
          </Radio.Group>
        )
      },
    },
    {
      key: 'enableStatus',
      title: '启用状态',
      ellipsis: true,
      render: (is: number, record: any) => {
        return (
          <Switch checked={!!is} onChange={() => onConfigUpChange(record, !is)} autoFocus={true} />
        )
      },
    },
  ]
  return _columns
}
