/*
 * @Author: linqibin
 * @Date: 2023-07-12 08:51:13
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-12 18:49:31
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { WorkOrderAlarm } from '@/api/facility'
import { useCallback, useState } from 'react'

export function useAlarmOrderApi() {
  const [alarmDetailsInfoVO, setAlarmDetailsInfoVO] =
    useState<WorkOrderAlarm.ResAlarmOrderDetail['alarmDetailsInfoVO']>()
  const [initiatorVO, setInitiatorVO] =
    useState<WorkOrderAlarm.ResAlarmOrderDetail['initiatorVO']>()
  const [alarmInfo, setAlarmInfo] = useState<WorkOrderAlarm.ResAlarmOrderDetail['alarmInfo']>()
  const [deviceInfo, setDeviceInfo] = useState<WorkOrderAlarm.ResAlarmOrderDetail['deviceInfo']>()

  const [alarmOrderDetail, setAlarmOrderDetail] = useState<WorkOrderAlarm.ResAlarmOrderDetail>()

  const getAlarmOrderDetail = useCallback(async (params: WorkOrderAlarm.ReqAlarmOrderDetail) => {
    try {
      const res = await WorkOrderAlarm.getAlarmOrderDetailApi(params)
      const { code, data } = res
      if (code === 200) {
        setAlarmDetailsInfoVO(data.alarmDetailsInfoVO)
        setInitiatorVO(data.initiatorVO)
        setAlarmInfo(data.alarmInfo)
        setDeviceInfo(data.deviceInfo)
        setAlarmOrderDetail(data)
      }
    } catch (error) {}
  }, [])
  return {
    alarmDetailsInfoVO,
    initiatorVO,
    alarmInfo,
    deviceInfo,
    alarmOrderDetail,
    getAlarmOrderDetail,
  }
}
