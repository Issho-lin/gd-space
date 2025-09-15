import { useState } from 'react'
import { WorkOrderUsage } from '@/api/facility'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'

export function useWorkOrderUsageApi() {
  const [total, setTotal] = useState(0)
  const [workOrderUsagePages, setWorkOrderUsagePages] = useState<WorkOrderUsage.ResWorkOrderPage[]>(
    [],
  )
  const { run: fetchWorkOrderUsagePages, loading } = useRequest(async (params: WorkOrderUsage.WorkOrderPage) => {
    try {
      const res: any = await WorkOrderUsage.fetchWorkOrderUsageApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setWorkOrderUsagePages(data.data)
      }
    } catch (error) {}
  }, { manual: true })
  const exportWorkOrderUsage = useRequest(async (params) => {
    try {
      const res: any = await WorkOrderUsage.exportWorkOrderUsageApi(params)
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, { manual: true })
  return { total, loading, workOrderUsagePages, fetchWorkOrderUsagePages, exportWorkOrderUsage }
}
