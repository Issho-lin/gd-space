import { Switch } from 'antd'

/*
 * @Author: linqibin
 * @Date: 2023-01-09 14:56:42
 * @LastEditors: liuyue
 * @LastEditTime: 2023-03-09 14:59:17
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useColumn } from '@/hooks'
import { generateMapToOptions } from '@/utils/tool'

export function useColumns(
  onShowChange: (record: any, checked: boolean) => void,
  onClick?: (actionType: string, record: any) => void,
) {
  const _columns = [
    {
      key: 'projectName',
      title: '项目名称',
    },
    {
      key: 'planName',
      title: '计划名称',
      ellipsis: true,
    },
    {
      key: 'remarks',
      title: '计划描述',
      ellipsis: true,
    },
    {
      key: 'enableStatus',
      title: '启动状态',
      render: (is: number, record: any) => (
        <Switch
          checked={!!is}
          onChange={() => onShowChange(record, !is)}
          autoFocus={true}
          checkedChildren="开"
          unCheckedChildren="关"
        />
      ),
    },
  ]
  const [columns] = useColumn({
    _columns,
    actions: ['detail', 'edit', 'delete'],
    onClick,
    width: 180,
    fixed: 'right',
  })
  return [columns]
}

export const detailMap = [
  {
    key: 1,
    field: 'TEXT',
    label: '项目名称',
    name: 'projectName',
  },
  {
    key: 2,
    field: 'TEXT',
    label: '计划名称',
    name: 'planName',
  },
  {
    key: 5,
    field: 'TEXT',
    label: '计划执行方案',
    name: 'plan',
  },
  {
    key: 6,
    field: 'TEXT',
    label: '发布区域',
    name: 'buildingName',
  },
  {
    key: 7,
    field: 'TEXT',
    label: '媒体名称',
    name: 'mediaName',
  },
  {
    key: 3,
    field: 'TEXT',
    label: '计划描述',
    name: 'remarks',
  },
]

export const timeTypeOp = [
  {
    value: 1,
    label: '分钟',
  },
  {
    value: 2,
    label: '小时',
  },
  {
    value: 3,
    label: '天',
  },
  {
    value: 4,
    label: '周',
  },
  {
    value: 5,
    label: '月',
  },
  {
    value: 6,
    label: '年',
  },
]

export const timeTypeAry = ['分钟', '小时', '天', '周', '月', '年']

export const PROGRAM_PERIOD_MAP = new Map([
  ['day', '每天'],
  ['week', '周一到周天'],
  ['custom', '自定义日期'],
])

export const PROGRAM_PERIOD_OPTIONS = generateMapToOptions(PROGRAM_PERIOD_MAP)
