import { useRequest } from 'ahooks'
import { EnergyCfg } from '@/api/energy'
import { useCallback, useMemo, useState } from 'react'
export function useEnergyTypeCfgApi() {
  // 能源类型配置
  const [pageData, setPageData] = useState<EnergyCfg.ResEnergyType[]>([])
  const queryEnergyApi = useRequest(
    async (params: EnergyCfg.ReqEnergyTypeParams) => {
      try {
        const res = await EnergyCfg.fetchEnergyTypeCfgAPageApi(params)
        const { code, data } = res
        if (code === 200) {
          setPageData(data)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  // 能源类型配置 新增 OR 编辑
  const updateEnergyApi = useRequest(
    async (params: EnergyCfg.ReqEnergyTypeUpdateParams, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyCfg.fetchEnergyTypeCfgUpdateApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  // 能源类型配置 删除
  const deleteEnergyApi = useRequest(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyCfg.fetchEnergyTypeCfgDelApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  return { pageData, queryEnergyApi, updateEnergyApi, deleteEnergyApi }
}
export function useEnergyItemCfgApi() {
  // 分享类型配置
  const [treeData, setTreeData] = useState<EnergyCfg.ResEnergyItem[]>([])
  const queryEnergyTreeDataApi = useRequest(
    async (params: EnergyCfg.ReqEnergyItemParams) => {
      try {
        const res = await EnergyCfg.fetchEnergyItemCfgAPageApi(params)
        const { code, data } = res
        if (code === 200) {
          setTreeData(data)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  // 能源类型配置 新增 OR 编辑
  const createEnergyTreeDataApi = useRequest(
    async (params: EnergyCfg.ReqEnergyItemCreate, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyCfg.fetchEnergyItemCreateApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  // 能源类型配置 新增 OR 编辑
  const updateEnergyTreeDataApi = useRequest(
    async (params: EnergyCfg.ReqEnergyItemUpdate, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyCfg.fetchEnergyItemUpdateApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  const deleteEnergyTreeDataApi = useRequest(
    async (params: EnergyCfg.ReqEnergyItemDelete, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyCfg.fetchEnergyItemDeleteApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  // 能源类型配置 删除
  return {
    treeData,
    queryEnergyTreeDataApi,
    createEnergyTreeDataApi,
    updateEnergyTreeDataApi,
    deleteEnergyTreeDataApi,
  }
}
export function useEnergyFormCfgApi() {
  const [list, setList] = useState<EnergyCfg.ResEnergyFormList[]>([])
  // 表单字段code映射
  const formFieldCodeMap = useMemo(() => {
    const map: Map<string, EnergyCfg.ResEnergyFormList> = new Map()
    list.filter((v) => v.status === 0).forEach((v) => map.set(v.fieldVO.fieldCode, v))
    return map
  }, [list])
  const queryEnergyListApi = useRequest(
    async (params: EnergyCfg.ReqEnergyFormList) => {
      try {
        const res = await EnergyCfg.fetchEnergyFormListApi(params)
        const { data, code } = res
        if (code === 200) {
          setList(data)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  const updateFormUpdateApi = useRequest(
    async (params: EnergyCfg.ReqEnergyFormUpdate, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyCfg.fetchEnergyFormUpdateApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  const deleteFormItemApi = useRequest(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyCfg.fetchEnergyFormDeleteApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  const changeFormStatusApi = useRequest(
    async (params: { id: number; status: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyCfg.fetchEnergyFormStatusApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  const changeFormRequireApi = useRequest(
    async (params: { id: number; required: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyCfg.fetchEnergyFormRequiredApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  const sortFormListApi = useRequest(
    async (params: EnergyCfg.ReqEnergyFormSort, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyCfg.fetchEnergyFormSortApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  return {
    list,
    setList,
    sortFormListApi,
    formFieldCodeMap,
    deleteFormItemApi,
    queryEnergyListApi,
    updateFormUpdateApi,
    changeFormStatusApi,
    changeFormRequireApi,
  }
}
export function useEnergyFormFieldCfgApi() {
  const [list, setList] = useState<EnergyCfg.ResEnergyFieldList[]>([])
  const queryFormFieldApi = useRequest(
    async (params: EnergyCfg.ReqEnergyFieldList) => {
      try {
        const res = await EnergyCfg.fetchEnergyFieldListApi(params)
        const { code, data } = res
        if (code === 200) {
          setList(data)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  const createFormFieldApi = useRequest(
    async (params: EnergyCfg.ReqEnergyFieldCreate, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyCfg.fetchEnergyFieldCreateApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  const deleteFormFieldApi = useRequest(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyCfg.fetchEnergyFieldDeleteApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  const updateFormFieldApi = useRequest(
    async (params: EnergyCfg.ReqEnergyFieldUpdate, onSuccess: VoidFunction) => {
      try {
        const res = await EnergyCfg.fetchEnergyFieldUpdateApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  return { list, createFormFieldApi, queryFormFieldApi, deleteFormFieldApi, updateFormFieldApi }
}
export function useEnergyConverCfgApi() {
  // 能源换算配置
  const [pageData, setPageData] = useState<EnergyCfg.ResEnergyConver[]>([])
  const [total, setTotal] = useState(0)
  const queryEnergyApi = useRequest(
    async (params: EnergyCfg.ReqEnergyConverParams) => {
      try {
        const res = await EnergyCfg.fetchEnergyConverPageApi(params)
        const { code, data } = res
        if (code === 200) {
          setPageData(data?.data || [])
          setTotal(data?.total)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  // 新增
  const addEnergyApi = useRequest(
    async (params: EnergyCfg.ReqEnergyConverAddParams, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyCfg.fetchEnergyConverAddApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  // 更新
  const updateEnergyApi = useRequest(
    async (params: EnergyCfg.ReqEnergyConverUpdateParams, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyCfg.fetchEnergyConverUpdateApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  // 删除
  const deleteEnergyApi = useRequest(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyCfg.fetchEnergyConverDelApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  return { total, pageData, queryEnergyApi, addEnergyApi, updateEnergyApi, deleteEnergyApi }
}
export function useEnergyChargeCfgApi() {
  // 能源计费
  const [pageData, setPageData] = useState<EnergyCfg.ResEnergyCharge[]>([])
  const [total, setTotal] = useState(0)
  const queryEnergyApi = useRequest(
    async (params: EnergyCfg.ReqEnergyChargeParams) => {
      try {
        const res = await EnergyCfg.fetchEnergyChargePageApi(params)
        const { code, data } = res
        if (code === 200) {
          setPageData(data?.data || [])
          setTotal(data?.total)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  // 新增
  const addEnergyApi = useRequest(
    async (params: EnergyCfg.ReqEnergyChargeAddParams, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyCfg.fetchEnergyChargeAddApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  // 更新
  const updateEnergyApi = useRequest(
    async (params: EnergyCfg.ReqEnergyChargeUpdateParams, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyCfg.fetchEnergyChargeUpdateApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  // 删除
  const deleteEnergyApi = useRequest(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyCfg.fetchEnergyChargeDelApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  return { total, pageData, queryEnergyApi, addEnergyApi, updateEnergyApi, deleteEnergyApi }
}
