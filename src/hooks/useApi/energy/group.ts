import { EnergyGroup } from '@/api/energy'
import { useRequest } from 'ahooks'
import { useState } from 'react'

export function useModelGroupApi() {
  const [total, setTotal] = useState<number>(0)
  const [pageData, setPageData] = useState<EnergyGroup.ResModelGroupPageData[]>([])
  // 模型分组 分页
  const queryModelGroupApi = useRequest(
    async (params: EnergyGroup.ReqModelGroupPageData) => {
      try {
        const res = await EnergyGroup.fetchModelGroupPageDataApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setPageData(data.data)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  const [groupList, setGroupList] = useState<EnergyGroup.ResModelGroupList[]>([])
  // 模型分组 模型列表
  const queryModelGroupListApi = useRequest(
    async (params: EnergyGroup.ReqModelGroupList) => {
      try {
        const res = await EnergyGroup.fetchModelGroupListApi(params)
        const { code, data } = res
        if (code === 200) {
          setGroupList(data)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  // 模型分组 新增分组
  const createModelGroupApi = useRequest(
    async (params: EnergyGroup.ReqModelGroupCreate, onSuccess?: VoidFunction) => {
      const res = await EnergyGroup.fetchModelGroupCreateApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )
  const updateModelGroupApi = useRequest(
    async (params: EnergyGroup.ReqModelGroupUpdate, onSuccess?: VoidFunction) => {
      const res = await EnergyGroup.fetchModelGroupUpdateApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )
  const deleteModelGroupApi = useRequest(
    async (params: EnergyGroup.ReqModelGroupDelete, onSuccess?: VoidFunction) => {
      const res = await EnergyGroup.fetchModelGroupDeleteApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )
  return {
    total,
    pageData,
    queryModelGroupApi,
    groupList,
    queryModelGroupListApi,
    createModelGroupApi,
    updateModelGroupApi,
    deleteModelGroupApi,
  }
}
export function useModelAuthApi() {
  const [total, setTotal] = useState<number>(0)
  const [pageData, setPageData] = useState<EnergyGroup.ResModelAuthList[]>([])
  //  模型列表
  const queryModelAuthPageApi = useRequest(
    async (params: EnergyGroup.ReqModelAuthList) => {
      try {
        const res = await EnergyGroup.fetchModelAuthListApi(params)
        const { code, data } = res
        if (code === 200) {
          setPageData(data.data)
          setTotal(data.total)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  //  模型授权
  const createModelAuthApi = useRequest(
    async (params: EnergyGroup.ReqModelAuthCreate, onSuccess?: VoidFunction) => {
      const res = await EnergyGroup.fetchModelAuthCreateApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )
  //  授权编辑
  const updateModelAuthApi = useRequest(
    async (params: EnergyGroup.ReqModelAuthUpdate, onSuccess?: VoidFunction) => {
      const res = await EnergyGroup.fetchModelAuthUpdateApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )
  //  项目开启、关闭授权

  const changeModelAuthApi = useRequest(
    async (params: EnergyGroup.ReqModelAuthChange, onSuccess?: VoidFunction) => {
      const res = await EnergyGroup.fetchModelAuthChangeApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )
  const queryModelAuthStateApi = useRequest(
    async (params: EnergyGroup.ReqModelAuthState, onSuccess?: (v: number) => void) => {
      const res = await EnergyGroup.fetchModelAuthStateApi(params)
      if (res.code === 200) {
        onSuccess?.(res.data.authorizeStatus)
      }
    },
    { manual: true },
  )
  const cancelModelAuthApi = useRequest(
    async (params: { authorizeId: number; authorizeStatus: number }, onSuccess?: VoidFunction) => {
      const res = await EnergyGroup.fetchModelAuthCancelApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )
  return {
    total,
    pageData,
    queryModelAuthPageApi,
    createModelAuthApi,
    updateModelAuthApi,
    changeModelAuthApi,
    queryModelAuthStateApi,
    cancelModelAuthApi,
  }
}
