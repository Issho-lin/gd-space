import { DispatchRecord } from '@/api/dispatch'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
export function useRecordApi() {
  const {
    run: getPlanRecordPages,
    data: { total = 0, data: recordPages = [] } = {},
    loading: pageLoading,
  } = useRequest(
    async (params: DispatchRecord.ReqPlanRecordPage) => {
      const res = await DispatchRecord.getPlanRecordPagesApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  const {
    run: getPlanRecordDetail,
    data: recordDetail = [],
    loading: detailLoading,
  } = useRequest(
    async (params: DispatchRecord.ReqPlanRecordDetail) => {
      const res = await DispatchRecord.getPlanRecordDetailApi(params)
      if (res.code === 200) {
        return res.data ?? []
      }
      return []
    },
    { manual: true },
  )

  const { run: exportPlanRecord, loading: exportLoading } = useRequest(
    async (params: DispatchRecord.ReqExportPlanRecord) => {
      const res = await (<any>DispatchRecord.exportPlanRecordApi(params))
      if (res) {
        downloadExcel(res)
      }
    },
    { manual: true },
  )

  const { run: operatePlan, loading: operateLoading } = useRequest(
    async (params: DispatchRecord.ReqOperatePlan, onSuccess?: VoidFunction) => {
      const res = await DispatchRecord.operatePlanApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { runAsync: endPlan, loading: endLoading } = useRequest(
    async (params: DispatchRecord.ReqEndPlan, onSuccess?: VoidFunction) => {
      const res = await DispatchRecord.endPlanApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
      return res.code
    },
    { manual: true },
  )

  const { runAsync: deletePlanRecord } = useRequest(
    async (params: DispatchRecord.ReqDelPlanRecord, onSuccess?: VoidFunction) => {
      const res = await DispatchRecord.deletePlanRecordApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
      return res.code
    },
    { manual: true },
  )

  const { run: getPlanRecordFlow, data: recordFlowList = [] } = useRequest(
    async (params: DispatchRecord.ReqPlanRecordFlow) => {
      const res = await DispatchRecord.getPlanRecordFlowApi(params)
      if (res.code === 200) {
        return res.data
      }
      return []
    },
    { manual: true },
  )

  const { runAsync: getRecordDetail } = useRequest(
    async (params: DispatchRecord.ReqRecordDetail) => {
      const res = await DispatchRecord.getRecordDetailApi(params)
      if (res.code === 200) {
        return res.data
      }
      return null
    },
    { manual: true },
  )

  return {
    getPlanRecordPages,
    total,
    recordPages,
    pageLoading,
    getPlanRecordDetail,
    recordDetail,
    detailLoading,
    exportPlanRecord,
    exportLoading,
    operatePlan,
    operateLoading,
    endPlan,
    endLoading,
    deletePlanRecord,
    getPlanRecordFlow,
    recordFlowList,
    getRecordDetail,
  }
}
