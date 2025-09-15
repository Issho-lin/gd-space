import { Switch } from 'antd'
import { useFilters } from '@hooks'
import { ColorBlock } from '@/components/colorpicker'
import { fieldMap, MetricMap, MetricOpt } from '@/constans/enery'

export function useEnergyTypeFliterColumns({ onFilter }: { onFilter: (v: number) => void }) {
  const [filterColumn] = useFilters({
    _columns: [
      {
        key: 'energy',
        title: '能源类型',
      },
      {
        key: 'metric',
        title: '度量类型',
        onFilter: onFilter,
        filters: MetricOpt,
        render: (v: number) => MetricMap.get(v),
      },
      {
        key: 'color',
        title: '颜色模型',
        render: (color: string) => <ColorBlock color={color} />,
      },
      {
        key: 'unit',
        title: '基本单位',
      },
      {
        key: 'unit1000',
        title: '基本单位/1000',
      },
      {
        key: 'unit100000',
        title: '基本单位/100000',
      },
      {
        key: 'sort',
        title: '排序',
        sorter: true,
      },
    ],
  })
  return filterColumn
}
export const _column = [
  {
    key: 'name',
    title: '分项类型名称',
  },
  {
    key: 'code',
    title: '分项类型编码',
  },
  {
    key: 'level',
    title: '分项等级',
  },
]
export const fieldColumn = [
  {
    key: 'fieldName',
    title: '字段名称',
  },
  {
    key: 'fieldType',
    title: '字段类型',
  },
  {
    key: 'initType',
    title: '初始化类型',
  },
]
export function useFormColumn({
  onChangeStatus,
  onChangeRequired,
}: {
  onChangeStatus: (record: any, checked: boolean) => void
  onChangeRequired: (record: any, checked: boolean) => void
}) {
  return [
    {
      key: 'fieldName',
      title: '字段名称',
    },
    {
      key: 'fieldType',
      title: '字段类型',
      render: (v: number) => fieldMap.get(v),
    },
    {
      key: 'status',
      title: '启用状态',
      render: (v: boolean, r: any) => {
        return (
          <Switch
            className="action-switch"
            checkedChildren="开"
            unCheckedChildren="关"
            checked={v}
            onChange={(b) => onChangeStatus(r, b)}
          />
        )
      },
    },
    {
      key: 'required',
      title: '是否必填',
      render: (v: boolean, r: any) => {
        return (
          <Switch
            className="action-switch"
            checkedChildren="开"
            unCheckedChildren="关"
            checked={v}
            onChange={(b) => onChangeStatus(r, b)}
          />
        )
      },
    },
  ]
}
