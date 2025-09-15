import { InspectionPath } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'
export function useInspectionPathApi() {
  const [total, setTotal] = useState(0)
  const [inspectionPathPages, setInspectionPathPages] = useState<
    InspectionPath.ResInspectionPathPage[]
  >([])
  /** 分页  */
  const { run: fetchInspectionPathPages, loading } = useRequest(
    async (params: InspectionPath.ReqInspectionPathPageParams) => {
      try {
        const res: any = await InspectionPath.fetchInspectionPathPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setInspectionPathPages(data.data)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 新增 编辑 */
  const addOrUpdataInspectionPath = useRequest(
    async (params: InspectionPath.ReqAddType, onSuccess?: VoidFunction) => {
      try {
        const res = await InspectionPath.addInspectionPathApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 查询 */
  const queryInspectionPath = useCallback(
    async (
      params: { id: number },
      onSuccess?: (data: InspectionPath.ResQueryInspectionPath) => void,
    ) => {
      try {
        const res: any = await InspectionPath.queryInspectionPathApi(params)
        const { code, data } = res
        if (code === 200) {
          onSuccess?.(data)
        }
      } catch (error) {}
    },
    [],
  )
  /** 启用OR关闭 */
  const changeStatusInspectionPath = useRequest(
    async (params: { id: number; status: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await InspectionPath.changeInspectionPathApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 删除 */
  const deleteInspectionPath = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await InspectionPath.deleteInspectionPathApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  const queryInspectionPathList = useCallback(
    async (onSuccess?: (data: InspectionPath.ResInspectionPathList[]) => void) => {
      try {
        const res = await InspectionPath.queryInspectionPathListApi()
        const { code, data } = res
        if (code === 200) {
          onSuccess?.(data)
        }
      } catch (error) {}
    },
    [],
  )
  const queryInspectionItemsStdList = useCallback(
    async (params: { itemType: 1 | 2; objectId: number }) => {
      try {
        const res = await InspectionPath.queryInspectionItemsStdListApi(params)
        const { code, data } = res
        if (code === 200) {
          return data
        }
      } catch (error) {}
    },
    [],
  )
  const queryInspectionPathDetailApi = useCallback(
    async (
      params: { id: number; detail?: 1 | 0 },
      onSuccess?: (data: InspectionPath.ResInspectionPathDetail) => void,
    ) => {
      try {
        const res = await InspectionPath.queryInspectionPathDetailApi(params)
        const { code, data } = res
        if (code === 200) {
          onSuccess?.(data)
        }
      } catch (error) {}
    },
    [],
  )
  return {
    total,
    loading,
    inspectionPathPages,
    queryInspectionPath,
    deleteInspectionPath,
    fetchInspectionPathPages,
    addOrUpdataInspectionPath,
    changeStatusInspectionPath,
    queryInspectionPathList,
    queryInspectionItemsStdList,
    queryInspectionPathDetailApi,
  }
}
