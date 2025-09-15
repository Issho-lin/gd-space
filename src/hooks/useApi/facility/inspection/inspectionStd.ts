import { useCallback, useState } from 'react'
import { InspectionStd } from '@/api/facility'
import { useRequest } from 'ahooks'
export function useInspectionStdApi() {
  const [total, setTotal] = useState<number>(0)
  const [inspectionStdPages, setInspectionStdPages] = useState<
    InspectionStd.ResInspectionStdPages[]
  >([])
  const { run: fetchInspectionStdPages, loading } = useRequest(
    async (params: InspectionStd.ReqInspectionStdPages) => {
      try {
        const res: any = await InspectionStd.fetchInspectionStdPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setInspectionStdPages(data.data)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  const deleteInspectionStd = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await InspectionStd.deleteInspectionStdApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  const createInspectionStd = useRequest(
    async (params: InspectionStd.ReqCreateInspectionStd, onSuccess?: VoidFunction) => {
      try {
        const res = await InspectionStd.createInspectionStdApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  const updateInspectionStd = useRequest(
    async (params: InspectionStd.ReqUpdateInspectionStd, onSuccess?: VoidFunction) => {
      try {
        const res = await InspectionStd.updateInspectionStdApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  const queryInspectionStd = useCallback(
    async (params: number, onSuccess?: (data: InspectionStd.ResQueryInspectionStd) => void) => {
      try {
        const res: any = await InspectionStd.queryInspectionStdApi(params)
        const { code, data } = res
        if (code === 200) {
          onSuccess?.(data as InspectionStd.ResQueryInspectionStd)
        }
      } catch (error) {}
    },
    [],
  )
  return {
    total,
    loading,
    inspectionStdPages,
    fetchInspectionStdPages,
    deleteInspectionStd,
    createInspectionStd,
    updateInspectionStd,
    queryInspectionStd,
  }
}
export function useInspectionItemApi() {
  const [total, setTotal] = useState<number>(0)
  const [inspectionItemPages, setInspectionItemPages] = useState<
    InspectionStd.ResInspectionItemPage[]
  >([])
  const { run: fetchInspectionItemPages, loading } = useRequest(
    async (params: InspectionStd.ReqInspectionItemPage) => {
      try {
        const res: any = await InspectionStd.fetchInspectionItemPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setInspectionItemPages(data.data)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  const deleteInspectionItem = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await InspectionStd.deleteInspectionItemApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  const createOrUpdateInspectionItem = useRequest(
    async (params: InspectionStd.ResSaveInspectionItem, onSuccess?: VoidFunction) => {
      try {
        const res = await InspectionStd.createOrUpdateInspectionItemApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  return {
    total,
    loading,
    inspectionItemPages,
    fetchInspectionItemPages,
    deleteInspectionItem,
    createOrUpdateInspectionItem,
  }
}
export function useInspectionRecordApi() {
  const [total, setTotal] = useState<number>(0)
  const [inspectionRecordPages, setInspectionRecordPages] = useState<
    InspectionStd.ResInspectionRecordList[]
  >([])
  const { run: fetchInspectionRecordPages, loading } = useRequest(
    async (params: InspectionStd.ReqInspectionRecordPage) => {
      try {
        const res: any = await InspectionStd.fetchInspectionRecordPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setInspectionRecordPages(data.data)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  return { fetchInspectionRecordPages, inspectionRecordPages, total, loading }
}
