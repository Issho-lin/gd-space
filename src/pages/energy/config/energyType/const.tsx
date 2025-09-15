import { useFilters } from '@hooks'
import { ColorBlock } from '@/components/colorpicker'
import { MetricMap, MetricOpt } from '@/constans/enery'

export function useEnergyTypeFliterColumns({ onFilter }: { onFilter: (v: number) => void }) {
  const [filterColumn] = useFilters({
    _columns: [
      {
        key: 'typeName',
        title: '能源类型',
      },
      {
        key: 'measureType',
        title: '度量类型',
        onFilter: onFilter,
        filters: MetricOpt,
        width: 120,
        render: (v: number) => MetricMap.get(v),
      },
      {
        key: 'modelColor',
        title: '颜色模型',
        render: (color: string) => <ColorBlock color={color} />,
      },
      {
        key: 'basicUnitKwh',
        title: '基本单位',
      },
      {
        key: 'basicUnitMwh',
        title: '基本单位/1000',
      },
      {
        key: 'basicUnitGwh',
        title: '基本单位/100000',
      },
      {
        key: 'sort',
        title: '排序',
        width: 100,
        sorter: (a, b) => {
          if (b.sort === null) return -1
          if (a.sort === null) return 1
          return a.sort - b.sort
        },
      },
    ],
  })
  return filterColumn
}
