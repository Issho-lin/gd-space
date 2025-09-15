import { Switch } from 'antd'
import { useColumn } from '@/hooks'
import { ISONLINE_TYPE_MAP, PLAN_STATUS_MAP } from '../const'
import { generateMapToOptions } from '@/utils/tool'
import type { DataNode } from './add'
export const PLAN_TYPE_MAP = new Map([
  [1, '线下巡检'],
  // [2, '自动巡检'],
])
/**巡检计划 计划类型 */
export const PLAN_TYPE_OPTIONS = generateMapToOptions(PLAN_TYPE_MAP)
export const inspectionType = [
  { value: 0, label: '线下巡检' },
  { value: 1, label: '自动巡检' },
]
export const inspectionPlanStatusOptions = [
  { value: 1, label: '未开始' },
  { value: 2, label: '进行中' },
  { value: 3, label: '已结束' },
]
export function useColumns(
  onShowChange: (record: any, checked: boolean) => void,
  handleAction?: (actionType: string, record: any) => void,
) {
  const _columns = [
    {
      key: 'projectName',
      title: '项目名称',
      ellipsis: true,
    },
    {
      key: 'planName',
      title: '巡检计划名称',
      ellipsis: true,
    },
    {
      key: 'status',
      title: '启用状态',
      ellipsis: true,
      render: (val: boolean, record: any) => {
        return (
          <Switch
            className="action-switch"
            checkedChildren="开"
            unCheckedChildren="关"
            checked={val}
            onChange={(bool) => onShowChange(record, bool)}
          />
        )
      },
    },
    {
      key: 'planStatus',
      title: '计划状态',
      ellipsis: true,
      render: (t: number) => PLAN_STATUS_MAP.get(t),
    },
    {
      key: 'pathName',
      title: '关联的巡检路线',
      ellipsis: true,
    },
    {
      key: 'planType',
      title: '计划类型',
      ellipsis: true,
      render: (t: number) => ISONLINE_TYPE_MAP.get(t),
    },
    {
      key: 'planCode',
      title: '计划编号',
      ellipsis: true,
    },
  ]
  const [columns] = useColumn({
    _columns,
    actions: ['overview', 'delete', 'edit', 'inspection'],
    fixed: 'right',
    onClick: handleAction,
    renderCustom: {
      inspection: (record) => (record.planStatus === 2 ? null : <a>一键触发</a>),
      delete: (record) => (record.planStatus === 2 ? null : <a>删除</a>),
      edit: (record) => (record.planStatus === 2 ? null : <a>编辑</a>),
    },
    showCount: 4,
    width: 160,
  })
  return [columns]
}
export const plainOptions = [
  { label: '所有人可见', value: 0 },
  { label: '指定可见范围', value: 1 },
]
export const executionCycleOptions = [
  { label: '按天', value: 0 },
  { label: '按周', value: 1 },
  // { label: '按月', value: 2 },
  // { label: '按季度', value: 3 },
  // { label: '按半年', value: 4 },
  // { label: '按年', value: 5 },
]
export const range = (start: number, end: number) => {
  const result: number[] = []
  for (let i = start; i < end; i++) {
    result.push(i)
  }
  return result
}
export const POINT_TYPE_MAP = new Map([
  [1, '设备'],
  [2, '空间'],
])

export const updateTreeData = (
  list: DataNode[],
  key: React.Key,
  children: DataNode[],
): DataNode[] =>
  list.map((node) => {
    if (node.key === key) {
      return {
        ...node,
        children,
      }
    }
    if (node.children) {
      return {
        ...node,
        children: updateTreeData(node.children, key, children),
      }
    }
    return node
  })
