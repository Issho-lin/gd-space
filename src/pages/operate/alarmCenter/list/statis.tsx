import { useCallback, useMemo } from 'react'
import DataPanel from './dataPanel'
import { useApi } from '@/hooks'

interface IProps {
  categoryId?: string
  subCategoryId?: string
  borderless?: boolean
}

const AlarmStatis: React.FC<IProps> = ({ categoryId, subCategoryId, borderless }) => {
  const {
    Elevator: { useFetchStatisticAlarmInfoApi },
  } = useApi('Integration')
  const { statisticAlarmInfo, fetchStatisticAlarmInfo, loading } = useFetchStatisticAlarmInfoApi()

  //产品数据面板
  const updataStatic = useCallback(() => {
    if (!categoryId) return
    fetchStatisticAlarmInfo({
      categoryId,
      subCategoryId,
    })
  }, [categoryId, fetchStatisticAlarmInfo, subCategoryId])

  const dataList = useMemo(() => {
    return [
      {
        label: '未消警',
        value: statisticAlarmInfo?.notRemoveAlarmTotal,
      },
      {
        label: '已消警',
        value: statisticAlarmInfo?.removeAlarmTotal,
      },
      {
        label: '全部',
        value: statisticAlarmInfo?.total,
      },
      {
        label: '最近24小时告警次数',
        value: statisticAlarmInfo?.lastAlarmTotal,
      },
    ]
  }, [
    statisticAlarmInfo?.lastAlarmTotal,
    statisticAlarmInfo?.notRemoveAlarmTotal,
    statisticAlarmInfo?.removeAlarmTotal,
    statisticAlarmInfo?.total,
  ])
  return (
    <DataPanel data={dataList} updata={updataStatic} loading={loading} borderless={borderless} />
  )
}
export default AlarmStatis
