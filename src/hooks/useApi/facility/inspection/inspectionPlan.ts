import { InspectionPlan } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'
export function useInspectionPlanApi() {
  const [total, setTotal] = useState(0)
  const [inspectionPlanPages, setInspectionPlanPages] = useState<
    InspectionPlan.ResInspectionPlanPage[]
  >([])
  /** 分页  */
  const { run: fetchInspectionplanPages, loading } = useRequest(
    async (params: InspectionPlan.InspectionPlanPageParams) => {
      try {
        const res: any = await InspectionPlan.fetchInspectionPlanPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setInspectionPlanPages(data.data)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  const queryInspectionPlanPages = useCallback(async (params: { id: number }) => {
    try {
      const res: any = await InspectionPlan.queryInspectionPlanPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        return data
      }
    } catch (error) {}
  }, [])
  const switchInspectionPlanPages = useRequest(
    async (params: { id: number; status: 0 | 1 }, onSuccess?: VoidFunction) => {
      try {
        const res: any = await InspectionPlan.switchInspectionPlanPagesApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  /** 新增  */
  const createInspectionPlanPages = useRequest(
    async (params: InspectionPlan.ReqCreatePlan, onSuccess?: VoidFunction) => {
      try {
        const res = await InspectionPlan.createInspectionPlanPagesApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /**  编辑 */
  const updateInspectionPlanPages = useRequest(
    async (params: InspectionPlan.ReqUpdatePlan, onSuccess?: VoidFunction) => {
      try {
        const res = await InspectionPlan.updateInspectionPlanPagesApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 删除 */
  const deleteInspectionPlanPages = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await InspectionPlan.deleteInspectionPlanPagesApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  /** 删除 */
  const generateInspectionPlanTask = useCallback(async (id: number, onSuccess?: VoidFunction) => {
    try {
      const res = await InspectionPlan.generateInspectionPlanTaskApi(id)
      const { code } = res
      if (code === 200) {
        onSuccess?.()
      }
    } catch (error) {}
  }, [])

  return {
    total,
    loading,
    inspectionPlanPages,
    generateInspectionPlanTask,
    deleteInspectionPlanPages,
    fetchInspectionplanPages,
    updateInspectionPlanPages,
    createInspectionPlanPages,
    queryInspectionPlanPages,
    switchInspectionPlanPages,
  }
}
