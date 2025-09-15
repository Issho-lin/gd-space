import { useRequest } from 'ahooks'
import { EnergyGraph } from '@/api/energy'
import { DeviceType } from '@/api/open'

import { useState } from 'react'
export function useEnergyGraphApi() {
  const [treeData, setTreeData] = useState<EnergyGraph.ResEnergyGraphTreeData>()
  const queryGraphTreeDataApi = useRequest(
    async (
      params: EnergyGraph.ReqEnergyGraphTreeData,
      onSuccess?: (d: EnergyGraph.ResEnergyGraphTreeData) => void,
    ) => {
      try {
        const res = await EnergyGraph.fetchEnergyGraphTreeDataApi(params)
        const { code, data } = res
        if (code === 200) {
          setTreeData(data)
          onSuccess?.(data)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  const updateGraphTreeDataApi = useRequest(
    async (params: EnergyGraph.ReqEnergyGraphTreeDataUpdata, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyGraph.fetchEnergyGraphTreeDataUpdateApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  const editGraphTreeDataNodeApi = useRequest(
    async (params: EnergyGraph.ReqEnergyGraphTreeDataEdit, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyGraph.fetchEnergyGraphTreeDataEditApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  const cutGRaphTreeDataNodeApi = useRequest(
    async (params: EnergyGraph.ReqEnergyGraphTreeCut, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyGraph.fetchEnergyGraphTreeDataCutApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  const deleteGraphTreeNodeApi = useRequest(
    async (params: EnergyGraph.ReqEnergyGraphTreeDel, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyGraph.fetchEnergyGraphTreeDataDelApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  const citeGraphTreeDataApi = useRequest(
    async (params: EnergyGraph.ReqEnergyGraphTreeCite, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyGraph.fetchEnergyGraphTreeDataCiteApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  return {
    citeGraphTreeDataApi,
    deleteGraphTreeNodeApi,
    queryGraphTreeDataApi,
    treeData,
    updateGraphTreeDataApi,
    editGraphTreeDataNodeApi,
    cutGRaphTreeDataNodeApi,
  }
}
export function useEnergyTemplateApi() {
  const [total, setTotal] = useState(0)
  const [pageData, setPageData] = useState<EnergyGraph.ResEnergyTemplatePageData[]>([])
  const queryEnergyTemplatePage = useRequest(
    async (params: EnergyGraph.ReqEnergyTemplatePageData) => {
      try {
        const res = await EnergyGraph.fetchEnergyTemplatePageApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setPageData(data.data)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  const createEnergyTemplateApi = useRequest(
    async (params: EnergyGraph.ReqEnergyTemplateCreate, onSuccess?: (id: number) => void) => {
      try {
        const res = await EnergyGraph.fetchEnergyTemplateCreateApi(params)
        const { code, data } = res
        if (code === 200) onSuccess?.(data)
      } catch (error) {}
    },
    { manual: true },
  )
  const deleteEnergyTemplateApi = useRequest(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyGraph.fetchEnergyTemplateDeleteApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  const copyEnergyTemplateApi = useRequest(
    async (params: { templateId: number }, onSuccess?: (id: number) => void) => {
      try {
        const res = await EnergyGraph.fetchEnergyTemplateCopyApi(params)
        const { code, data } = res
        if (code === 200) onSuccess?.(data)
      } catch (error) {}
    },
    { manual: true },
  )
  const topEnergyTemplateApi = useRequest(
    async (params: { id: number; isTop: number }, onSuccess?: VoidFunction) => {
      const res = await EnergyGraph.fetchEnergytemplateTopApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )
  return {
    total,
    pageData,
    queryEnergyTemplatePage,
    createEnergyTemplateApi,
    deleteEnergyTemplateApi,
    copyEnergyTemplateApi,
    topEnergyTemplateApi,
  }
}
export function useEnergyModelApi() {
  // 模型管理 - 模型分页
  const [total, setTotal] = useState<number>(0)
  const [pageData, setPageData] = useState<EnergyGraph.ResGraphModelItem[]>([])
  const queryEnergyModelPageDataApi = useRequest(
    async (params: EnergyGraph.ReqGraphModelPage) => {
      try {
        const res = await EnergyGraph.fetchEnergyGraphModelPageDataApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setPageData(data.data)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  // 模型管理 - 模型新增
  const createEnergyModelApi = useRequest(
    async (params: EnergyGraph.ReqGraphModelCreate, onSuccess?: (id: number) => void) => {
      const res = await EnergyGraph.fetchEnergyGraphModelCreateApi(params)
      const { code } = res
      if (code === 200) onSuccess?.(res.data)
    },
    { manual: true },
  )
  // 模型管理 - 模型删除
  const deleteEnergyModelApi = useRequest(
    async (params: { modelId: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyGraph.fetchEnergyGraphModelDeleteApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  // 模型管理 - 查询模型树
  const [treeData, setTreeData] = useState<EnergyGraph.ResGraphModelTreeData>()
  const queryEnergyModelTreeApi = useRequest(
    async (params: { modelId: number; queryDate?: string }) => {
      try {
        const res = await EnergyGraph.fetchEnergyModelTreeDataApi(params)
        const { data, code } = res
        if (code === 200) {
          setTreeData(data)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  // 模型管理 - 新增编辑节点
  const updateEnergyModelNodeApi = useRequest(
    async (params: EnergyGraph.ReqModelCreate, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyGraph.fetchEnergyModelCreateApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    { manual: true },
  )
  // 模型管理 - 删除节点
  const deleteEnergyModelNodeApi = useRequest(
    async (params: { subItemId: string }, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyGraph.fetchEnergyModelDeleteNodeApi(params)
        const { code } = res
        if (code === 200) onSuccess?.()
      } catch (error) {}
    },
    {
      manual: true,
    },
  )
  // 模型管理 - 新增关联计量表
  const createEnergyModelCalculate = useRequest(
    async (
      params: EnergyGraph.ReqEnergyModelCreateCalculate,
      onSuccess?: (data: EnergyGraph.equipmentVOList[]) => void,
    ) => {
      try {
        const res = await EnergyGraph.fetchEnergyModelCalculateCreateApi(params)
        const { code, data } = res
        if (code === 200) {
          onSuccess?.(data)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  // 模型管理 - 编辑关联计量表
  const updateEnergyModelCalculate = useRequest(
    async (params: EnergyGraph.ReqEnergyModelCalculateUpdate, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyGraph.fetchEnergyModelCalculateUpdateApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  // 模型管理 - 删除关联计量表
  const deleteEnergyModelCalculate = useRequest(
    async (params: EnergyGraph.ReqEnergyModelCalculateDelete, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyGraph.fetchEnergyModelCalculateDeleteApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  // 模型管理 - 发布模型或保存草稿
  const releaseEnergyModelApi = useRequest(
    async (params: EnergyGraph.ReqEnergyModelrelease, onSuccess?: VoidFunction) => {
      try {
        const res = await EnergyGraph.fetchEnergyModelreleaseApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  // 模型管理 - 复制模型新增
  const copyEnergyModelApi = useRequest(
    async (params: { modelId: number }, onSuccess?: (n: number) => void) => {
      const res = await EnergyGraph.fetchEnergyModelCopyApi(params)
      if (res.code === 200) {
        onSuccess?.(res.data)
      }
    },
    { manual: true },
  )
  const copyEnergyModelByTemplateApi = useRequest(
    async (params: { templateId: number }, onSuccess?: (id: number) => void) => {
      const res = await EnergyGraph.fetchEnergyModelByTemplateApi(params)
      if (res.code === 200) {
        onSuccess?.(res.data)
      }
    },
    { manual: true },
  )
  // 模型管理 - 剪切粘贴模型分项
  const cutEnergyModelApi = useRequest(
    async (params: { cutId: string; pasteId: string }, onSuccess?: VoidFunction) => {
      const res = await EnergyGraph.fetchEnergyModelCutApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )
  // 模型管理 - 模型编辑复制模板添加
  const copyEnergyModelTempApi = useRequest(
    async (params: { templateId: number; pasteId: string }, onSuccess?: VoidFunction) => {
      const res = await EnergyGraph.fetchEnergyModelCopyTempApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )
  const [modelList, setModelList] = useState<EnergyGraph.ResEnergyModelList[]>([])
  const queryEnergyModelListApi = useRequest(
    async (params: EnergyGraph.ReqEnergyModelList) => {
      const res = await EnergyGraph.fetchEnergyModelListApi(params)
      if (res.code === 200) {
        setModelList(res.data)
      }
    },
    { manual: true },
  )

  //编辑计量配置
  const updateMeteringEquipment = useRequest(
    async (params: EnergyGraph.ReqMeteringEquipment, onSuccess?: VoidFunction) => {
      const res = await EnergyGraph.fetchMeteringEquipment(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  // 查询 line
  const [modelLine, setModelLine] = useState<EnergyGraph.ResEnergyModelLine[]>([])
  const queryEnergyModelLineApi = useRequest(
    async (params: EnergyGraph.ReqEnergyModelLine) => {
      const res = await EnergyGraph.fetchEnergyModelLineApi(params)
      if (res.code === 200) {
        setModelLine(res.data)
      }
    },
    { manual: true },
  )

  const changeEnergyModelTopApi = useRequest(
    async (params: { modelId: number; isTop: number }, onSuccess?: VoidFunction) => {
      const res = await EnergyGraph.fetchEnergyModelTopApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )
  return {
    updateMeteringEquipment,
    queryEnergyModelListApi,
    modelList,
    treeData,
    queryEnergyModelTreeApi,
    deleteEnergyModelApi,
    queryEnergyModelPageDataApi,
    pageData,
    total,
    createEnergyModelApi,
    updateEnergyModelNodeApi,
    deleteEnergyModelNodeApi,
    createEnergyModelCalculate,
    updateEnergyModelCalculate,
    deleteEnergyModelCalculate,
    releaseEnergyModelApi,
    copyEnergyModelApi,
    cutEnergyModelApi,
    copyEnergyModelTempApi,
    modelLine,
    queryEnergyModelLineApi,
    changeEnergyModelTopApi,
    copyEnergyModelByTemplateApi,
  }
}
export function useCommonApi() {
  const [deviceTypeList, setDeviceTypeList] = useState<DeviceType.ResDeviceTypeList[]>([])
  const queryDeviceTypeListApi = useRequest(
    async (params: { subCategoryId: string }) => {
      try {
        const res = await DeviceType.getDeviceTypeListApi(params)
        const { code, data } = res
        if (code === 200) {
          setDeviceTypeList(data)
        }
      } catch (error) {}
    },
    {
      manual: true,
    },
  )
  const [total, setTotal] = useState<number>()
  const [pageData, setPageData] = useState<EnergyGraph.ResEnergyModelDevicePage[]>([])
  const queryDevicePageDataApi = useRequest(
    async (params: EnergyGraph.ReqEnergyModelDevicePage) => {
      try {
        const res = await EnergyGraph.fetchEnergyModelDevicePageApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setPageData(data.data)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  const [property, setProperty] = useState<EnergyGraph.ResSubitemProperty>()
  const querySubitemPropertyApi = useRequest(
    async (params: { subItemId: string }) => {
      try {
        const res = await EnergyGraph.fetchSubitemPropertyByIdApi(params)
        const { code, data } = res
        if (code === 200) {
          setProperty(data)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  const [configura, setConfigura] = useState<EnergyGraph.ResSubitemConfigura>()
  const querySubitemConfiguraApi = useRequest(
    async (params: { subItemId: string }) => {
      try {
        const res = await EnergyGraph.fetchSubitemConfiguraByIdApi(params)
        const { code, data } = res
        if (code === 200) {
          setConfigura(data)
        }
      } catch (error) {}
    },
    {
      manual: true,
    },
  )

  return {
    deviceTypeList,
    queryDeviceTypeListApi,
    total,
    pageData,
    queryDevicePageDataApi,
    property,
    querySubitemPropertyApi,
    configura,
    querySubitemConfiguraApi,
  }
}
