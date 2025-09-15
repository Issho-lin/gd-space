/*
 * @Author: linqibin
 * @Date: 2024-01-23 16:38:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-26 14:54:51
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { useParams } from 'react-router-dom'
import CreatePath from './create'
import type { MaintenancePlan } from '@/api/facility'
import { useEffect, useState } from 'react'
import { useApi, useLocation } from '@/hooks'
import dayjs from 'dayjs'
export default function () {
  const { operate } = useParams<{ operate: string }>()
  const {
    query: { id },
  } = useLocation<{ id: number }>()
  const {
    MaintenancePlan: { useMaintenancePlanApi },
  } = useApi('Facility')
  const { queryMaintenancePlan, maintenancePlanDetail } = useMaintenancePlanApi()
  const [defaultValues, setDefaultValues] = useState<MaintenancePlan.ResQueryList>()
  useEffect(() => {
    if (id) {
      queryMaintenancePlan({ id })
    }
  }, [queryMaintenancePlan, id])
  useEffect(() => {
    const params = {
      projectId: maintenancePlanDetail?.projectId,
      planName: maintenancePlanDetail?.planName,
      expectWorkingHours: maintenancePlanDetail?.expectWorkingHours
        ? maintenancePlanDetail?.expectWorkingHours + ''
        : 0,
      period: maintenancePlanDetail?.period,
      isAlways: maintenancePlanDetail?.isAlways,
      objType: maintenancePlanDetail?.objType,
      assetClassification: maintenancePlanDetail?.assetClassification
        ? JSON.parse(maintenancePlanDetail.assetClassification)
        : undefined,
      startDate: maintenancePlanDetail?.startDate
        ? dayjs(maintenancePlanDetail.startDate)
        : undefined,
      endDate: maintenancePlanDetail?.endDate ? dayjs(maintenancePlanDetail.endDate) : undefined,
      startTime: maintenancePlanDetail?.startTime
        ? dayjs(maintenancePlanDetail.startTime, 'HH:mm:ss')
        : undefined,
      endTime: maintenancePlanDetail?.endTime
        ? dayjs(maintenancePlanDetail.endTime, 'HH:mm:ss')
        : undefined,
      assetDeviceRequestList: maintenancePlanDetail?.assetDeviceRequestList
        ? maintenancePlanDetail.assetDeviceRequestList.map((item) => ({
            ...item,
            id: item.deviceId,
          }))
        : [],
    }
    setDefaultValues(params as any)
  }, [maintenancePlanDetail])
  if (`${operate}` === '1') {
    return <CreatePath />
  }
  if (`${operate}` === '2') {
    return <CreatePath id={id} defaultValues={defaultValues} noEdit={false} />
  }
}
