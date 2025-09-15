/*
 * @Author: pengli
 * @Date: 2023-07-20 10:06:47
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-23 10:53:45
 * @Description: 保养计划
 *
 * Copyright (c) 2023 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Switch } from 'antd'
import { useColumn } from '@/hooks'
import { generateMapToOptions } from '@/utils/tool'
export const FREQUENCY_MAP = new Map([
  [1, '半月'],
  [2, '月度'],
  [3, '季度'],
  [4, '半年度'],
  [5, '年度'],
])
/**保养计划 保养周期 */
export const FREQUENCY_OPTIONS = generateMapToOptions(FREQUENCY_MAP)
/**保养计划 保养对象类型 */
export const OBJTYPE_MAP = new Map([
  [0, '按品类'],
  [1, '按设备'],
])
export const OBJTYPE_OPTIONS = generateMapToOptions(OBJTYPE_MAP)
/**保养计划 保养计划状态 */
export const PLANSTATUS_MAP = new Map([
  [0, '未开始'],
  [1, '进行中'],
  [2, '已结束'],
])
export const PLANSTATUS_OPTIONS = generateMapToOptions(PLANSTATUS_MAP)
/**保养计划 保养计划启用状态 */
export const PLANABLESTATUS_MAP = new Map([
  [0, '未启用'],
  [1, '启用'],
])
export const PLANABLESTATUS_OPTIONS = generateMapToOptions(PLANABLESTATUS_MAP)
export function useColumns(
  onShowChange: (record: any, checked: boolean) => void,
  onClick?: (actionType: string, record: any) => void,
) {
  const _columns = [
    // {
    //   key: 'projectName',
    //   title: '所属项目',
    //   ellipsis: true,
    // },
    {
      key: 'planName',
      title: '保养计划名称',
      ellipsis: true,
    },
    {
      key: 'status',
      title: '启用状态',
      render: (is: number, record: any) => (
        <Switch
          checked={!!is}
          onChange={() => onShowChange(record, !is)}
          autoFocus={true}
          checkedChildren="启用"
          unCheckedChildren="未启用"
        />
      ),
    },
    {
      key: 'planStatus',
      title: '计划状态',
      ellipsis: true,
      render: (num: number) => PLANSTATUS_MAP.get(num),
    },
    {
      key: 'planCode',
      title: '计划编号',
      ellipsis: true,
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

export const assetClassificationCloumns = [
  {
    key: 'deviceNumber',
    title: '设备资产编码',
    ellipsis: true,
  },
  {
    key: 'deviceName',
    title: '设备台账',
    ellipsis: true,
  },
]
export const assetClassificationSelectedCloumns = [
  {
    key: 'assetClassificationName',
    // key: 'classificationName',
    title: '资产品类',
    ellipsis: true,
  },
  {
    key: 'deviceNumber',
    title: '设备资产编码',
    ellipsis: true,
  },
  {
    key: 'deviceName',
    title: '设备台账',
    ellipsis: true,
  },
]
