import { AccessRecord } from '@/api/community'
import { ZoneVisitor } from '@/api/zone'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useVisitorApi() {
  const { run: getVisitorAppointmentStatis, data: statistics = [] } = useRequest(
    async (params?: { projectId?: number }) => {
      const res = await ZoneVisitor.getVisitorAppointmentStatisApi(params)
      if (res.code === 200 && res.data) {
        return [
          { label: '全部', value: res.data.total.toLocaleString() },
          { label: '待审核', value: res.data.waitAudit.toLocaleString() },
          { label: '已完成', value: res.data.completed.toLocaleString() },
          { label: '已过期', value: res.data.expired.toLocaleString() },
        ]
      }
      return [
        { label: '全部', value: '--' },
        { label: '待审核', value: '--' },
        { label: '已完成', value: '--' },
        { label: '已过期', value: '--' },
      ]
    },
    { manual: true },
  )

  const {
    run: getVisitorAppointmentPages,
    data: { total = 0, data: records = [] } = {},
    loading,
  } = useRequest(
    async (params: ZoneVisitor.ReqVisitorPages) => {
      const res = await ZoneVisitor.getVisitorAppointmentPagesApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  const { runAsync: getVisitorAppointmentInfo, data: info } = useRequest(
    async (params: { id: number }) => {
      const res = await ZoneVisitor.getVisitorAppointmentInfoApi(params)
      if (res.code === 200) {
        return res.data
      }
    },
    { manual: true },
  )

  const { run: approveVisitorAppointment, loading: approveLoading } = useRequest(
    async (params: ZoneVisitor.ReqApproveVisitor, onSuccess?: VoidFunction) => {
      const res = await ZoneVisitor.approveVisitorAppointmentApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: rejectVisitorAppointment, loading: rejectLoading } = useRequest(
    async (params: ZoneVisitor.ReqRejectVisitor, onSuccess?: VoidFunction) => {
      const res = await ZoneVisitor.rejectVisitorAppointmentApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  return {
    getVisitorAppointmentStatis,
    statistics,
    getVisitorAppointmentPages,
    total,
    records,
    loading,
    getVisitorAppointmentInfo,
    info,
    approveVisitorAppointment,
    approveLoading,
    rejectVisitorAppointment,
    rejectLoading,
  }
}

export function useVisitorOpenRecordApi() {
  const [openLog, setOpenLog] = useState<ZoneVisitor.ResVisitorOpenRecord[]>([])
  const [total, setTotal] = useState(0)
  const { run: fetchOpenLog, loading } = useRequest(
    async (params: ZoneVisitor.ReqVisitorOpenRecord) => {
      try {
        const res = await ZoneVisitor.getVisitorOpenRecordApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setOpenLog(
            data.data.map((item) => ({
              ...item,
              key: item.logId,
            })),
          )
        }
      } catch (err) {}
    },
    { manual: true },
  )

  const [picUrl, setPicUrl] = useState<string>()
  /** 开门记录详情 */
  const fetchOpenLogDetail = useCallback(async (params: { logId: number }) => {
    try {
      const res = await AccessRecord.fetchOpenLogDetailApi(params)
      if (res.code === 200) {
        setPicUrl(res.data)
      }
    } catch (error) {}
  }, [])
  return {
    fetchOpenLog,
    openLog,
    total,
    fetchOpenLogDetail,
    picUrl,
    setPicUrl,
    loading,
  }
}
