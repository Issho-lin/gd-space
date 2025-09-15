import { InspectionRecord } from '@/api/facility'
import { useCallback, useState } from 'react'

export function useInspectionRecordApi() {
  const [total, setTotal] = useState(0)
  const [inspecionRecordPages, setInspecionRecordPages] =
    useState<InspectionRecord.ResInspectionRecordPage[]>()
  const getInspecionRecordPages = useCallback(
    async (params: InspectionRecord.ReqInspectionRecordPage) => {
      try {
        const res = await InspectionRecord.fetchInspectionRecordPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setInspecionRecordPages(data.data)
        }
      } catch (error) {}
    },
    [],
  )
  const closeInspecionRecord = useCallback(
    async (params: InspectionRecord.ReqCoseInspectionRecordPage, onSuccess?: VoidFunction) => {
      try {
        const res = await InspectionRecord.fetchCloseInspectionRecordApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  const [inspecionRecordList, setInspecionRecordList] = useState<
    InspectionRecord.ReqInspectionRecordList[]
  >([])
  const getInspecionRecordList = useCallback(
    async (params: InspectionRecord.ReqInspectionRecordList) => {
      try {
        const res = await InspectionRecord.fetchInspectionRecordListsApi(params)
        const { code, data } = res
        if (code === 200) {
          setInspecionRecordList(data)
        }
      } catch (error) {}
    },
    [],
  )
  const [inspecionRecordReport, setInspecionRecordReport] =
    useState<InspectionRecord.ResInspectionRecordReport>()
  const getInspecionRecordReport = useCallback(
    async (params: InspectionRecord.ReqInspectionRecordReport) => {
      try {
        const res = await InspectionRecord.fetchInspectionRecordReportApi(params)
        const { code, data } = res
        if (code === 200) {
          setInspecionRecordReport(data)
        }
      } catch (error) {}
    },
    [],
  )
  return {
    total,
    inspecionRecordPages,
    inspecionRecordList,
    inspecionRecordReport,
    getInspecionRecordPages,
    closeInspecionRecord,
    getInspecionRecordList,
    getInspecionRecordReport,
  }
}
