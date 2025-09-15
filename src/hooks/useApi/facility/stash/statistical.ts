import { StashStatistical } from '@/api/facility'
import { useState } from 'react'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
export function useStatisticalApi() {
  const [total, setTotal] = useState(0)
  const [inOutBoundPages, setInOutBoundPages] = useState([])
  const { run: fetchInOutBoundPages, loading } = useRequest(async (params: StashStatistical.InOutBoundPage) => {
    try {
      const res: any = await StashStatistical.fetchInOutBoundPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setInOutBoundPages(data.data)
      }
    } catch (error) {}
  }, { manual: true })
  const exportStatical = useRequest(async (params) => {
    try {
      const res: any = await StashStatistical.exportStatisicalApi(params)
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, { manual: true })
  return { total, loading, inOutBoundPages, fetchInOutBoundPages, exportStatical }
}
