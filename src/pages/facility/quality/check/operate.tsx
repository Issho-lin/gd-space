import DetailTask from './detail/index'
import { useApi, useLocation } from '@/hooks'
import { createContext, useCallback, useEffect, useState } from 'react'
import type { ResCheckTaskItem } from '@/api/facility/quality/check'
interface IProps {
  active?: number
  reload?: () => void
}

export const DefaultValuesContext = createContext<IProps>({})
export default function () {
  const {
    query: { id },
  } = useLocation<{ id: number }>()
  const {
    QualityCheck: { useQualityCheckApi },
  } = useApi('Facility')
  const { fetchQualityCheckInfo, qualityCheckInfo, detLoading } = useQualityCheckApi()
  const reload = useCallback(() => {
    fetchQualityCheckInfo({ id })
  }, [fetchQualityCheckInfo, id])
  useEffect(() => {
    reload()
  }, [reload])
  const [checkTaskInfo, setCheckTaskInfo] = useState<ResCheckTaskItem>()
  useEffect(() => {
    setCheckTaskInfo(qualityCheckInfo)
  }, [qualityCheckInfo])

  return (
    <DefaultValuesContext.Provider value={{ reload, active: checkTaskInfo?.checkRange }}>
      <DetailTask defaultValues={checkTaskInfo} loading={detLoading}/>
    </DefaultValuesContext.Provider>
  )
}
