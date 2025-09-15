import { DispatchLibrary } from '@/api/dispatch'
import { useRequest } from 'ahooks'

export function useLibraryApi() {
  const {
    run: getPlanLibraryPages,
    data: { total = 0, records: libList = [] } = {},
    loading: fetchLoading,
  } = useRequest(
    async (params: DispatchLibrary.ReqPlanLibraryPage) => {
      const res = await DispatchLibrary.getPlanLibraryPagesApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, records: [] }
    },
    { manual: true },
  )

  const { run: addPlanLibrary, loading: addLoading } = useRequest(
    async (params: DispatchLibrary.ReqAddPlanLibrary, onSuccess?: VoidFunction) => {
      const res = await DispatchLibrary.addPlanLibraryApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: updatePlanLibrary, loading: updateLoading } = useRequest(
    async (params: DispatchLibrary.ReqUpdatePlanLibrary, onSuccess?: VoidFunction) => {
      const res = await DispatchLibrary.updatePlanLibraryApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { runAsync: deletePlanLibrary } = useRequest(
    async (params: DispatchLibrary.ReqDeletePlanLibrary, onSuccess?: VoidFunction) => {
      const res = await DispatchLibrary.deletePlanLibraryApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
      return res.code
    },
    { manual: true },
  )

  return {
    getPlanLibraryPages,
    total,
    libList,
    fetchLoading,
    addPlanLibrary,
    addLoading,
    updatePlanLibrary,
    updateLoading,
    deletePlanLibrary,
  }
}

export function useLibListApi() {
  const { run: getPlanLibraryList, data: libList = [] } = useRequest(
    async (params: { projectId: number }) => {
      const res = await DispatchLibrary.getPlanLibraryListApi(params)
      if (res.code === 200) {
        return res.data.map((item) => ({ label: item.libName, value: item.libId, extra: item }))
      }
      return []
    },
    { manual: true },
  )
  return { getPlanLibraryList, libList }
}

export function useLibFlowApi() {
  const { run: addLibFlow, loading } = useRequest(
    async (params: DispatchLibrary.ReqAddLibFlow, onSuccess?: VoidFunction) => {
      const res = await DispatchLibrary.addLibFlowApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: getLibFlow, data: libFlow } = useRequest(
    async (params: { libId: number }) => {
      const res = await DispatchLibrary.getLibFlowApi(params)
      if (res.code === 200) {
        return res.data
      }
      return []
    },
    { manual: true },
  )
  return { addLibFlow, loading, getLibFlow, libFlow }
}
