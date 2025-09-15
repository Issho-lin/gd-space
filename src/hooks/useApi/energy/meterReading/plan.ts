/*
 * @Author: linqibin
 * @Date: 2024-08-23 09:59:54
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-23 14:31:18
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { MeterReadingPlan } from '@/api/energy'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'

export function useMeterPlanApi() {
  const {
    run: getMeterReadingPlanPages,
    data: { records, total } = { records: [], total: 0 },
    loading,
  } = useRequest(
    async (params: MeterReadingPlan.ReqMeterReadingPlanPage) => {
      const res = await MeterReadingPlan.getMeterReadingPlanPagesApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, records: [] }
    },
    { manual: true },
  )

  const { run: getMeterReadingPlanDetail, data: detail } = useRequest(
    async (params: { id: number }) => {
      const res = await MeterReadingPlan.getMeterReadingPlanDetailApi(params)
      if (res.code === 200) {
        return res.data
      }
    },
    { manual: true },
  )

  const { runAsync: saveOrUpdateReadingPlan, loading: confirmLoading } = useRequest(
    async (params: MeterReadingPlan.ReqSaveOrUpdatePlan) => {
      const res = await MeterReadingPlan.saveOrUpdateReadingPlanApi(params)
      if (res.code === 200) {
        return Promise.resolve(res.code)
      }
      return Promise.reject(new Error('error'))
    },
    { manual: true },
  )

  const { run: exportMeterReadingPlan, loading: exportLoading } = useRequest(
    async (params: MeterReadingPlan.ReqExportPlan) => {
      const res = await (<any>MeterReadingPlan.exportMeterReadingPlanApi(params))
      if (res) {
        downloadExcel(res)
      }
    },
    { manual: true },
  )

  return {
    getMeterReadingPlanPages,
    records,
    total,
    loading,
    saveOrUpdateReadingPlan,
    confirmLoading,
    getMeterReadingPlanDetail,
    detail,
    exportMeterReadingPlan,
    exportLoading,
  }
}
