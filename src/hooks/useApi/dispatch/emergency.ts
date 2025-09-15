/*
 * @Author: linqibin
 * @Date: 2024-08-02 18:21:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-09 11:43:27
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { DispatchEmergency } from '@/api/dispatch'
import { useRequest } from 'ahooks'

export function useEmergencyApi() {
  const {
    run: getEmergencyPages,
    data: { total = 0, records: emergencyPages = [] } = {},
    loading: fetchLoading,
  } = useRequest(
    async (params: DispatchEmergency.ReqEmergencyPages) => {
      const res = await DispatchEmergency.getEmergencyPagesApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, records: [] }
    },
    { manual: true },
  )

  const { run: addEmergency, loading: addLoading } = useRequest(
    async (params: DispatchEmergency.ReqAddEmergy, onSuccess?: VoidFunction) => {
      const res = await DispatchEmergency.addEmergencyApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: updateEmergency, loading: updateLoading } = useRequest(
    async (params: DispatchEmergency.ReqUpdateEmergency, onSuccess?: VoidFunction) => {
      const res = await DispatchEmergency.updateEmergencyApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { runAsync: deleteEmergency } = useRequest(
    async (params: { reserveId: number }, onSuccess?: VoidFunction) => {
      const res = await DispatchEmergency.deleteEmergencyApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
      return res.code
    },
    { manual: true },
  )

  const { runAsync: checkPlan } = useRequest(
    async (params: { reserveId: number }) => {
      const res = await DispatchEmergency.checkPlanApi(params)
      if (res.code === 200) {
        return res.data
      }
      return null
    },
    { manual: true },
  )

  const { runAsync: startPlan, loading: startLoading } = useRequest(
    async (params: DispatchEmergency.ReqStartPlan, onSuccess?: VoidFunction) => {
      const res = await DispatchEmergency.startPlanApi(params)
      if (res.code === 200) {
        onSuccess?.()
        return res.data
      }
      return null
    },
    { manual: true },
  )

  return {
    getEmergencyPages,
    total,
    emergencyPages,
    fetchLoading,
    addEmergency,
    addLoading,
    updateEmergency,
    updateLoading,
    deleteEmergency,
    checkPlan,
    startPlan,
    startLoading,
  }
}

export function useEmergencyPlanApi() {
  const { run: getReservePlan, data: planList = [] } = useRequest(
    async (params: { libId: number }) => {
      const res = await DispatchEmergency.getReservePlanApi(params)
      if (res.code === 200) {
        return res.data.map((item) => ({ label: item.reserveName, value: item.reserveId }))
      }
      return []
    },
    { manual: true },
  )

  return { getReservePlan, planList }
}
