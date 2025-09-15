import { Tool } from '@/api/setting'
import { useRequest } from 'ahooks'
import { number } from 'echarts'
import { useCallback, useState } from 'react'

export function useGroupAPi() {
  const [groupList, setGroupList] = useState<any>([])
  const [groupOption, setGroupOption] = useState([])
  const [productSubCategoryList, setProductSubCategoryList] = useState<any[]>([])

  const { run: fetchGroupOption } = useRequest(
    async (params: { projectId: number }) => {
      try {
        const res: any = await Tool.fetchGroupOptionApi(params)
        const { code, data } = res
        if (code === 200) {
          setGroupOption(
            data?.map((item) => {
              return {
                label: item.name,
                value: item.id,
              }
            }) || [],
          )
        }
      } catch (err) {}
    },
    { manual: true },
  )

  const { run: fetchGroupList, loading } = useRequest(
    async (params: Tool.FetchGroupListParams) => {
      try {
        const res = await Tool.fetchGroupListApi(params)
        const { code, data } = res
        if (code === 200) {
          setGroupList(
            data?.map((item) => {
              return {
                ...item,
                title: item.name,
                key: item.id,
                children: item?.recordList?.map((childrenItem) => {
                  return {
                    ...childrenItem,
                    title: childrenItem.name,
                    key: childrenItem.id,
                  }
                }),
              }
            }) || [],
          )
        }
      } catch (err) {}
    },
    { manual: true },
  )

  const { run: fetchAllProductSubCategoryWithRecord } = useRequest(
    async (params: { projectId: number }) => {
      try {
        const res = await Tool.fetchAllProductSubCategoryWithRecordApi(params)
        const { code, data } = res
        if (code === 200) {
          setProductSubCategoryList(
            data?.map((item) => {
              return {
                ...item,
                title: item.categoryName,
                key: item.categoryId,
                children: item?.recordList?.map((childrenItem) => {
                  return {
                    ...childrenItem,
                    title: childrenItem.recordName,
                    key: childrenItem.recordId,
                  }
                }),
              }
            }) || [],
          )
        }
      } catch (err) {}
    },
    { manual: true },
  )

  const { run: dispatchAddOrUpdateGroup, loading: confirmLoading } = useRequest(
    async (params: Tool.AddOrUpdateGroupParams, onSuccess?: () => void) => {
      try {
        let dispatch = Tool.dispatchAddGroupApi
        if (params.id) {
          dispatch = Tool.dispatchUpdateGroupApi
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )

  const dispatchDeleteGroup = useCallback(
    async (params: Tool.DeleteGroupParams, onSuccess?: () => void) => {
      try {
        const res = await Tool.dispatchDeleteGroupApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  return {
    groupList,
    fetchGroupList,
    dispatchAddOrUpdateGroup,
    dispatchDeleteGroup,
    loading,
    confirmLoading,
    fetchGroupOption,
    groupOption,
    fetchAllProductSubCategoryWithRecord,
    productSubCategoryList,
  }
}

export function useImageCollectAPi() {
  const [imageCollectList, setImageCollectList] = useState<any>([])
  const [total, setTotal] = useState(0)
  const { run: fetchImageCollectList, loading } = useRequest(
    async (params: Tool.FetchImageCollectListParams) => {
      try {
        const res = await Tool.fetchImageCollectListApi(params)
        const { code, data } = res
        if (code === 200) {
          setImageCollectList(data.data)
          setTotal(data.total)
        }
      } catch (err) {}
    },
    { manual: true },
  )
  const { run: dispatchAddOrUpdateImageCollect, loading: confirmLoading } = useRequest(
    async (params: Tool.AddOrUpdateImageCollectParams, onSuccess?: () => void) => {
      try {
        let dispatch = Tool.dispatchAddImageCollectApi
        if (params.id) {
          dispatch = Tool.dispatchUpdateImageCollectApi
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )

  const dispatchDeleteImageCollect = useCallback(
    async (params: Tool.DeleteImageCollectParams, onSuccess?: () => void) => {
      try {
        const res = await Tool.dispatchDeleteImageCollectApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    total,
    imageCollectList,
    fetchImageCollectList,
    dispatchAddOrUpdateImageCollect,
    dispatchDeleteImageCollect,
    loading,
    confirmLoading,
  }
}

export function useTemplateAPi() {
  const [templateList, setTemplateList] = useState<any>([])
  const [total, setTotal] = useState(0)
  const [templateByProject, setTemplateByProject] = useState()

  const { run: fetchTemplateByProject } = useRequest(
    async (params: { projectId: number }) => {
      try {
        const res: any = await Tool.fetchTemplateByProjectApi(params)
        const { code, data } = res
        if (code === 200) {
          setTemplateByProject(
            data?.map((item) => {
              return {
                label: item.name,
                value: item.id,
              }
            }),
          )
        }
      } catch (err) {}
    },
    { manual: true },
  )
  const { run: fetchTemplateList, loading } = useRequest(
    async (params: Tool.FetchTemplateListParams) => {
      try {
        const res = await Tool.fetchTemplateListApi(params)
        const { code, data } = res
        if (code === 200) {
          setTemplateList(data.data)
          setTotal(data.total)
        }
      } catch (err) {}
    },
    { manual: true },
  )
  const { run: dispatchAddOrUpdateTemplateList, loading: confirmLoading } = useRequest(
    async (params: Tool.AddOrUpdateTemplateListParams, onSuccess?: () => void) => {
      try {
        let dispatch = Tool.dispatchAddTemplateListApi
        if (params.id) {
          dispatch = Tool.dispatchUpdateTemplateListApi
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )

  const dispatchDeleteTemplateList = useCallback(
    async (params: Tool.DeleteTemplateListParams, onSuccess?: () => void) => {
      try {
        const res = await Tool.dispatchDeleteTemplateListApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    total,
    templateList,
    fetchTemplateList,
    dispatchAddOrUpdateTemplateList,
    dispatchDeleteTemplateList,
    loading,
    confirmLoading,
    fetchTemplateByProject,
    templateByProject,
  }
}

export function useRecordAPi() {
  const [recordList, setRecordList] = useState<any>([])
  const [total, setTotal] = useState(0)

  const [clientMenu, setClientMenu] = useState([])

  const [configInfoById, setConfigInfoById] = useState<any>()
  const [productTree, setProductTree] = useState([])
  const [devIdsByRecordId, setDevIdsByRecordId] = useState([])

  const { run: fetchRecordList, loading } = useRequest(
    async (params: Tool.FetchRecordListParams) => {
      try {
        const res = await Tool.fetchRecordListApi(params)
        const { code, data } = res
        if (code === 200) {
          setRecordList(data.data)
          setTotal(data.total)
        }
      } catch (err) {}
    },
    { manual: true },
  )

  const { run: getConfigurationById } = useRequest(
    async (params: { id: number }) => {
      try {
        const res: any = await Tool.getConfigurationByIdApi(params)
        const { code, data } = res
        if (code === 200) {
          setConfigInfoById(data)
        }
      } catch (err) {}
    },
    { manual: true },
  )

  const { run: getProductTree } = useRequest(
    async (params: { templateId: string }) => {
      try {
        const res: any = await Tool.getProductTreeApi(params)
        const { code, data } = res
        if (code === 200) {
          setProductTree(data || [])
        }
      } catch (err) {}
    },
    { manual: true },
  )

  const saveRecordDevice = useCallback(
    async (params: Tool.SaveRecordDeviceParams, onSuccess?: () => void) => {
      try {
        const res = await Tool.saveRecordDeviceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  const getDevIdsByRecordId = useCallback(async (params: { recordId: string }) => {
    try {
      const res: any = await Tool.getDevIdsByRecordIdApi(params)
      const { code, data } = res
      if (code === 200) {
        setDevIdsByRecordId(data || [])
      }
    } catch (err) {}
  }, [])

  const { run: dispatchAddOrUpdateRecordList, loading: confirmLoading } = useRequest(
    async (params: Tool.AddOrUpdateRecordListParams, onSuccess?: () => void) => {
      try {
        let dispatch = Tool.dispatchAddRecordListApi
        if (params.id) {
          dispatch = Tool.dispatchUpdateRecordListApi
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )

  const dispatchDeleteRecordList = useCallback(
    async (params: Tool.DeleteRecordListParams, onSuccess?: () => void) => {
      try {
        const res = await Tool.dispatchDeleteRecordListApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  const { run: fetchClientMenuList } = useRequest(
    async (params: { menuClient: number }) => {
      try {
        const res: any = await Tool.fetchClientMenuResApi(params)
        const { code, data } = res
        if (code === 200) {
          setClientMenu(
            data?.map((item) => {
              return {
                value: item.resId,
                label: item.resName,
              }
            }),
          )
        }
      } catch (err) {}
    },
    { manual: true },
  )

  const dispatchMenuPublishList = useCallback(
    async (params: Tool.menuPublishParams, onSuccess?: () => void) => {
      try {
        const res = await Tool.menuPublishApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  const setDataSource = useCallback(
    async (params: Tool.setDataSourceParams, onSuccess?: () => void) => {
      try {
        const res = await Tool.setDataSourceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  const setDataImitate = useCallback(
    async (params: Tool.setDataImitateParams, onSuccess?: () => void) => {
      try {
        const res = await Tool.setDataImitateApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  return {
    total,
    recordList,
    fetchRecordList,
    dispatchAddOrUpdateRecordList,
    dispatchDeleteRecordList,
    loading,
    confirmLoading,
    fetchClientMenuList,
    clientMenu,
    dispatchMenuPublishList,
    setDataSource,
    setDataImitate,
    configInfoById,
    productTree,
    getConfigurationById,
    getProductTree,
    saveRecordDevice,
    getDevIdsByRecordId,
    devIdsByRecordId,
  }
}

export function useTemplateVariableAPi() {
  const [templateVariableList, setTemplateVariableList] = useState<any>([])
  const [productProperties, setProductProperties] = useState<any>([])

  const [total, setTotal] = useState(0)
  const { run: fetchTemplateVariableList, loading } = useRequest(
    async (params: Tool.FetchTemplateVariableListParams) => {
      try {
        const res = await Tool.fetchTemplateVariableListApi(params)
        const { code, data } = res
        if (code === 200) {
          setTemplateVariableList(data.data)
          setTotal(data.total)
        }
      } catch (err) {}
    },
    { manual: true },
  )
  const { run: dispatchAddOrUpdateTemplateVariableList, loading: confirmLoading } = useRequest(
    async (params: Tool.AddOrUpdateTemplateVariableListParams, onSuccess?: () => void) => {
      try {
        let dispatch = Tool.dispatchAddTemplateVariableListApi
        if (params.id) {
          dispatch = Tool.dispatchUpdateTemplateVariableListApi
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )

  const dispatchDeleteTemplateVariableList = useCallback(
    async (params: Tool.DeleteTemplateVariableListParams, onSuccess?: () => void) => {
      try {
        const res = await Tool.dispatchDeleteTemplateVariableListApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  const getProductProperties = useCallback(async (params: { productCode: string }) => {
    try {
      const res: any = await Tool.getProductPropertiesApi(params)
      const { code } = res
      if (code === 200) {
        setProductProperties(
          res.data?.map((item: any) => {
            return {
              ...item,
              label: item.varName,
              value: item.varName,
            }
          }),
        )
      }
    } catch (err) {}
  }, [])

  return {
    total,
    templateVariableList,
    fetchTemplateVariableList,
    dispatchAddOrUpdateTemplateVariableList,
    dispatchDeleteTemplateVariableList,
    loading,
    confirmLoading,
    getProductProperties,
    productProperties,
  }
}
