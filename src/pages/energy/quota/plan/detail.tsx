import Main from '@/layouts/detail'
import { Descriptions } from '@components'
import Title from './title'
import { useTranslation } from 'react-i18next'
import { SPLIT_MODE_MAP, planInfoColumns } from './const'
import { useApi, useLocation } from '@hooks'
import ViewCalendar from './ViewCalendar'
import { useEffect, useMemo, useState } from 'react'
import type { ResQuotoPlanBasicInfo } from '@/api/energy/quota'

const QuotaPlanDetail: React.FC = () => {
  const { t } = useTranslation('energy')
  const { query } = useLocation<{
    quotaPlanId: string
    projectId: number
    approvalId: string
    pre: string
  }>()
  const { useQuotaPlanInfoApi } = useApi('EnergyQuota')
  const { getQuotoPlanBasicInfo, getQuotoPlanPreBasicInfo } = useQuotaPlanInfoApi()

  const [basicInfo, setBasicInfo] = useState<ResQuotoPlanBasicInfo | null>(null)

  useEffect(() => {
    if (!query.quotaPlanId || query.pre === 'true') return
    getQuotoPlanBasicInfo({ quotaPlanId: +query.quotaPlanId }).then((res) => {
      setBasicInfo(res)
    })
  }, [getQuotoPlanBasicInfo, query.pre, query.quotaPlanId])

  useEffect(() => {
    console.log(query.pre === 'true')
    if (!query.quotaPlanId || !query.approvalId || query.pre !== 'true') {
      return
    }
    getQuotoPlanPreBasicInfo({
      quotaPlanId: +query.quotaPlanId,
      approvalId: +query.approvalId,
    }).then((res) => {
      setBasicInfo(res)
    })
  }, [getQuotoPlanPreBasicInfo, query.approvalId, query.pre, query.quotaPlanId])

  const data = useMemo(() => {
    if (!basicInfo) {
      return null
    }
    return {
      ...basicInfo,
      energyTypeName: basicInfo.typeName,
      modelItemName: basicInfo.energyModelSubItemName,
      planDate: `${basicInfo.planStartDate}~${basicInfo.planEndDate}`,
      splitTypeName: SPLIT_MODE_MAP.get(basicInfo.splitType),
    }
  }, [basicInfo])

  return (
    <Main title="详情">
      <div style={{ paddingTop: 20, paddingBottom: 30, margin: 'auto', maxWidth: 1280 }}>
        <Descriptions>
          {planInfoColumns.map((item) => (
            <Descriptions.Item key={item.key} label={item.label} span={8}>
              {data?.[item.key]} {item.key === 'totalEnergy' ? data?.unit : ''}
            </Descriptions.Item>
          ))}
        </Descriptions>
        <Title name={t('quota.plan.calendar')} />
        {!!basicInfo && (
          <ViewCalendar
            value={basicInfo.energyQuotaCalendarList}
            startDate={basicInfo.planStartDate}
            endDate={basicInfo.planEndDate}
            unit={basicInfo.unit}
          />
        )}
      </div>
    </Main>
  )
}
export default QuotaPlanDetail
