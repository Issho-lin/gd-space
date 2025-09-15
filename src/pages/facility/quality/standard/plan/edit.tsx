import { useLocation } from '@/hooks'
import CreatePlan from './create'
import { useState, useEffect } from 'react'
import dayjs from 'dayjs'
// const moment = require('moment')
const EditPlan: React.FC = () => {
  const {
    state: { record },
  } = useLocation()
  const [defaultValues, setDefaultValues] = useState<any>()
  useEffect(() => {
    const params = {
      ...record,
      checkRangeName: undefined,
      checkObjectsId: undefined,
      checkObjectsName: undefined,
      project: parserString(record.checkObjectsName, record.checkObjectsId),
      checkTargetCount: undefined,
      periodDate: undefined,
      timeRange: [dayjs(record.startDate), record.isAlways ? null : dayjs(record.endDate)],
      checkedList: [
        ...parserList(record.checkedByEmployees, record.checkedByEmployeesName, 'employee'),
        ...parserList(record.checkedByPostsId, record.checkedByPostsName, 'role'),
      ],
      qualifiedeList: [
        ...parserList(record.qualifiedReviewers, record.qualifiedReviewersName, 'employee'),
        ...parserList(record.qualifiedReviewPosts, record.qualifiedReviewPostsName, 'role'),
      ],
      closeList: [
        ...parserList(record.closeReviewers, record.closeReviewersName, 'employee'),
        ...parserList(record.closeReviewPosts, record.closeReviewPostsName, 'role'),
      ],
      updateTime: undefined,
      startDate: undefined,
      endDate: undefined,
      planStatus: undefined,
      planStatusName: undefined,
    }
    setDefaultValues(params)
  }, [record])
  return <CreatePlan defaultValues={defaultValues} />
}
function parserString(labelStr: string, valueStr: string): { label: string; value: number }[] {
  const labelArr = labelStr?.split(',')
  const valueArr = valueStr?.split(',')
  return labelArr.map((label, idx) => ({ label, value: Number(valueArr[idx]) }))
}
function parserList(
  idStr: string,
  nameStr: string,
  type: 'employee' | 'role',
): { key: string; id: number; name: string; type: 'employee' | 'role' }[] {
  const idArr = idStr?.split(',') || []
  const nameArr = nameStr?.split(',') || []
  return nameArr.map((name, idx) => ({
    key: `${type}_${idArr[idx]}`,
    name,
    id: Number(idArr[idx]),
    type,
  }))
}
export default EditPlan
