import { useCallback, useState } from 'react'
import { MaintenanceStandard } from '@/api/facility'
import { useRequest } from 'ahooks'

export function useMaintenanceStdApi() {
  const [total, setTotal] = useState<number>(0)
  const [stdPages, setStdPages] = useState<MaintenanceStandard.ResMaintenanceStdPages[]>([])

  /** 分页 */
  const { run: fetchMaintenanceStdPages, loading } = useRequest(
    async (params: MaintenanceStandard.ReqMaintenanceStdPages) => {
      try {
        const res: any = await MaintenanceStandard.fetchMaintenanceStdPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setStdPages(data.data)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  /** 新增 编辑 */
  const dispatchCreateOrUpdateMaintenanceStd = useRequest(
    async (params: MaintenanceStandard.ReqCreateMaintenanceStd, onSuccess?: VoidFunction) => {
      try {
        const res = await MaintenanceStandard.createOrUpdateMaintenanceStdApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 删除 */
  const dispathcDeleteMaintenanceStd = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await MaintenanceStandard.deleteMaintenanceStdApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  return {
    total,
    loading,
    stdPages,
    fetchMaintenanceStdPages,
    dispathcDeleteMaintenanceStd,
    dispatchCreateOrUpdateMaintenanceStd,
  }
}
export function useMaintenanceStdItemApi() {
  const [total, setTotal] = useState<number>(0)
  const [stdItemPages, setStdItemPages] = useState<
    MaintenanceStandard.ResMaintenanceStdItemPages[]
  >([])

  /** 分页 */
  const { run: fetchMaintenanceStdItemPages, loading } = useRequest(
    async (params: MaintenanceStandard.ReqMaintenanceStdItemPages) => {
      try {
        const res: any = await MaintenanceStandard.fetchMaintenanceStdItemPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setStdItemPages(data.data)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  /** 新增 编辑 */
  const dispatchCreateOrUpdateMaintenanceStdItem = useRequest(
    async (params: MaintenanceStandard.ReqCreateMaintenanceStdItem, onSuccess?: VoidFunction) => {
      try {
        const res = await MaintenanceStandard.createOrUpdateMaintenanceStditemApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 删除 */
  const dispathcDeleteMaintenanceStdItem = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await MaintenanceStandard.deleteMaintenanceStdItemApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  return {
    total,
    loading,
    stdItemPages,
    fetchMaintenanceStdItemPages,
    dispathcDeleteMaintenanceStdItem,
    dispatchCreateOrUpdateMaintenanceStdItem,
  }
}
export function useMaintenanceRecordApi() {
  const [total, setTotal] = useState<number>(0)
  const [maintenanceRecordPages, setMaintenanceRecordPages] = useState<
    MaintenanceStandard.ResMaintenanceRecordList[]
  >([])
  const { run: fetchMaintenanceRecordPages, loading } = useRequest(
    async (params: MaintenanceStandard.ReqMaintenanceRecordPage) => {
      try {
        const res: any = await MaintenanceStandard.fetchMaintenanceRecordPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setMaintenanceRecordPages(data.data)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  return { fetchMaintenanceRecordPages, maintenanceRecordPages, total, loading }
}
