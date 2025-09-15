import { WorkOrderMy } from '@/api/facility'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useMyOrderApi() {
  const [myOrderCount, setMyOrderCount] = useState<WorkOrderMy.ResMyOrderNum>({
    totalNum: 0,
    handledNum: 0,
    submitNum: 0,
  })
  /** 我的工单统计 */
  const getMyOrderCount = useCallback(async (params: WorkOrderMy.ReqMyOrder) => {
    try {
      const res = await WorkOrderMy.getMyOrderNumApi(params)
      const { code, data } = res
      if (code === 200 && data) {
        setMyOrderCount(data)
        return data
      }
    } catch (error) {}
  }, [])

  /** 我的工单-导出 */
  const exportMyOrder = useRequest(async (params: WorkOrderMy.ReqWorkOrderPages) => {
    try {
      const res = await (<any>WorkOrderMy.exportWorkOrderApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, { manual: true })

  return {
    myOrderCount,
    getMyOrderCount,
    exportMyOrder,
  }
}

export function useWorkOrderPages() {
  const [total, setTotal] = useState(0)
  const [workOrderPages, setWorkOrderPages] = useState<WorkOrderMy.ResWorkOrderPage[]>([])
  /** 获取工单列表 */
  const { run: getWorkOrderPages, loading } = useRequest(async (params: WorkOrderMy.ReqWorkOrderPages) => {
    try {
      const res = await WorkOrderMy.getWorkOrderPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setWorkOrderPages(data.data ?? [])
        setTotal(data.total ?? 0)
      }
    } catch (error) {}
  }, { manual: true })
  return {
    total,
    workOrderPages,
    getWorkOrderPages,
    loading
  }
}
