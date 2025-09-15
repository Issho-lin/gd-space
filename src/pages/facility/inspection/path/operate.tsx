import { useParams } from 'react-router-dom'
import CreatePath from './create'
import { useEffect, useState } from 'react'
import { useApi, useLocation } from '@/hooks'
import type { InspectionPath } from '@/api/facility'
export default function () {
  const [defaultVal, setDefaultVal] = useState<InspectionPath.ResQueryInspectionPath>()
  const { operate } = useParams<{ operate: string }>()
  const {
    query: { id },
  } = useLocation<{ id: number }>()
  const {
    InspectionPath: { useInspectionPathApi },
  } = useApi('Facility')
  const { queryInspectionPath } = useInspectionPathApi()
  useEffect(() => {
    if (`${operate}` !== '1') {
      queryInspectionPath({ id }, (data) => {
        setDefaultVal(data)
      })
    }
  }, [id, queryInspectionPath, operate])
  if (`${operate}` === '1') {
    return <CreatePath />
  }
  if (`${operate}` === '2') {
    return <CreatePath defaultVal={defaultVal} />
  }
}
