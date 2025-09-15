import { useColumn, useFilters } from '@/hooks'
import type { QualityStandard } from '@/api/facility'
import { Switch } from 'antd'
export const filtersOptions = [
  {
    value: 1,
    label: '总部',
  },
  {
    value: 2,
    label: '项目',
  },
]
export function useColumns(
  updateFilters: () => void,
  setPage: any,
  setColumnParams: any,
  changePlanStatus: (id: number, status: number) => void,
  onClick?: (actionType: string, record: any) => void,
) {
  const _columns = [
    {
      key: 'planName',
      title: '计划名称',
      ellipsis: true,
    },
    {
      key: 'checkObjectsName',
      title: '核查对象',
      ellipsis: true,
    },
    {
      key: 'checkRange',
      title: '核查范围',
      ellipsis: true,
      filters: filtersOptions,
      onFilter: (n: number) => {
        setColumnParams((p: any) => ({ ...p, checkRange: n }))
        updateFilters()
        setPage((p: { pageNum: number; pageSize: number }) => ({
          ...p,
          pageNum: 1,
        }))
      },
      render: (text: number) => {
        return filtersOptions.find((item) => item.value === text)?.label
      },
    },
    {
      key: 'checkTargetCount',
      title: '关联指标数',
      ellipsis: true,
    },
    {
      key: 'periodDate',
      title: '起止日期',
      ellipsis: true,
    },
    {
      key: 'checkedByEmployeesName',
      title: '核查人',
      ellipsis: true,
    },
    {
      key: 'updateTime',
      title: '最后编辑时间',
      ellipsis: true,
    },
    {
      key: 'planStatus',
      title: '状态',
      render: (is: number, record: QualityStandard.ResStandardPlanItem) => (
        <Switch
          checked={!!is}
          autoFocus={true}
          checkedChildren="已启用"
          unCheckedChildren="已关闭"
          onChange={(checked) => changePlanStatus(record.id, Number(checked))}
        />
      ),
    },
  ]
  const [filterColumn] = useFilters({ _columns })
  const [columns] = useColumn({
    _columns: filterColumn,
    actions: ['detail', 'edit', 'add', 'delete'],
    onClick,
    width: 180,
    fixed: 'right',
    renderCustom: { add: () => <a>关联指标</a> },
  })
  return [columns]
}
export const generationMethodOptions = [
  {
    value: 1,
    label: '按频次生成',
  },
  {
    value: 2,
    label: '手动生成',
  },
]
