/*
 * @Author: linqibin
 * @Date: 2024-05-13 18:37:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-30 09:33:07
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { useApi, useLocation } from '@hooks'
import { useEffect, useMemo } from 'react'
import CreateQuotaPlan from './create'
import { useTranslation } from 'react-i18next'
import type { FormInstance } from 'antd'
import dayjs from 'dayjs'

const EditQuotaPLan: React.FC<{ form: FormInstance }> = ({ form }) => {
  const { t } = useTranslation('energy')
  const { query } = useLocation<{ quotaPlanId: string }>()
  const { useQuotaPlanInfoApi } = useApi('EnergyQuota')
  const { getQuotoPlanBasicInfo, basicInfo } = useQuotaPlanInfoApi()

  useEffect(() => {
    if (!query.quotaPlanId) {
      return
    }
    getQuotoPlanBasicInfo({ quotaPlanId: +query.quotaPlanId }).then((res) => {
      if (!res) return
      form.setFieldsValue({
        planName: res.planName,
        typeConfigId: res.typeConfigId,
        energyModelId: res.energyModelId,
        energyModelSubItemId: [res.energyModelSubItemId],
        energyModelSubItemName: res.energyModelSubItemName,
        planDate: [dayjs(res.planStartDate), dayjs(res.planEndDate)],
        totalEnergy: res.totalEnergy,
        splitType: res.splitType,
        unit: res.unit,
        weightFactor: {
          weightFactorHoliday: res.weightFactorHoliday,
          weightFactorWeekday: res.weightFactorWeekday,
          weightFactorWeekend: res.weightFactorWeekend,
        },
        normalRange: {
          min: res.normalRangeStart,
          max: res.normalRangeEnd,
        },
        minDeviationRange: {
          min: res.minDeviationRange,
          max: res.normalRangeStart,
        },
        maxDeviationRange: {
          min: res.normalRangeEnd,
          max: res.maxDeviationRange,
        },
        seriousDeviationMinRange: {
          min: '无限',
          max: res.minDeviationRange,
        },
        seriousDeviationMaxRange: {
          min: res.maxDeviationRange,
          max: '无限',
        },
      })
    })
  }, [form, getQuotoPlanBasicInfo, query.quotaPlanId])

  const defaultInfo = useMemo(() => {
    return {
      planDate: `${basicInfo?.planStartDate}~${basicInfo?.planEndDate}`,
      splitType: basicInfo?.splitType,
      weightFactorHoliday: basicInfo?.weightFactorHoliday,
      weightFactorWeekday: basicInfo?.weightFactorWeekday,
      weightFactorWeekend: basicInfo?.weightFactorWeekend,
      totalEnergy: basicInfo?.totalEnergy,
    }
  }, [basicInfo])

  return (
    <CreateQuotaPlan
      form={form}
      operateType={2}
      quotaPlanId={query.quotaPlanId}
      approveStatus={basicInfo?.approveStatus}
      planStatus={basicInfo?.planStatus}
      title={t('quota.plan.edit_title')}
      defaultCalendarList={basicInfo?.energyQuotaCalendarList}
      defaultInfo={defaultInfo}
    />
  )
}
export default EditQuotaPLan
