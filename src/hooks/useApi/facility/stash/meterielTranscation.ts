import { StashMeterielTranscation } from '@/api/facility'
import { useState } from 'react'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
export function useMaterielTranscationApi() {
  const [total, setTotal] = useState(0)
  const [materielTranscationPages, setMaterielTranscationPages] = useState([])
  /**分页查询 物料交易 */
  const { run: fetchMaterielTranscationPages, loading } = useRequest(
    async (params: StashMeterielTranscation.MaterialPage) => {
      try {
        const res: any = await StashMeterielTranscation.fetchMaterialTranscationPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setMaterielTranscationPages(data.data)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /**导出 物料交易 */
  const exportMaterielTranscation = useRequest(
    async (params: StashMeterielTranscation.MaterialFilter) => {
      try {
        const res: any = await StashMeterielTranscation.fetchMaterialTranscationexportApi(params)
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  return {
    total,
    loading,
    materielTranscationPages,
    fetchMaterielTranscationPages,
    exportMaterielTranscation,
  }
}
