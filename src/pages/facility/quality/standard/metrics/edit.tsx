import { useEffect, useState } from 'react'
import { useLocation } from '@/hooks'
import CreateMetrics from './create'
import { isJSON } from '@/utils/tool'
import dayjs from 'dayjs'
// const moment = require('moment')
const EditMetrics: React.FC = () => {
  const {
    state: { record },
  } = useLocation()
  const [defaultValues, setDefaultValues] = useState<any>()
  useEffect(() => {
    const params = {
      checkPlanId: record?.checkPlanId,
      checkRange: record?.checkRange,
      checkProfessionCategoryId: record?.checkProfessionCategoryId,
      targetName: record?.targetName,
      targetScore: record?.targetScore,
      targetRequire: record?.targetRequire,
      targetImg:
        record?.targetImg && isJSON(record?.targetImg) ? JSON.parse(record?.targetImg) : [],
      imagePath: record?.imagePath,
      checkMethod: record?.checkMethod,
      generationMethod: record?.generationMethod,
      checkFrequency: record?.checkFrequency + 0,
      endDate: dayjs(dayjs(record?.endDate).format('YYYY-MM-DD')),
      frequencyStartDate: dayjs(dayjs(record?.frequencyStartDate).format('YYYY-MM-DD')),
      frequencyUnit: record?.frequencyUnit,
    }
    console.log(params)

    setDefaultValues(params)
  }, [record])
  return <CreateMetrics defaultValues={defaultValues} />
}
export default EditMetrics
