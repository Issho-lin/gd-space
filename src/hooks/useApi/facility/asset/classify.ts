import { AssetClassify } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

function reconcile(
  data: AssetClassify.ResAssetClassifyTree[],
  parentAssetTag?: number,
): AssetClassify.ResAssetClassifyTree[] {
  return data.map((item) => ({
    ...item,
    key: item.id,
    title: item.label,
    parentAssetTag: parentAssetTag ?? -1,
    children:
      item.hasChild && Array.isArray(item.children)
        ? reconcile(item.children, item.assetTag)
        : null,
  }))
}

export type AssetClassifyOptions = {
  value: number
  label: string
  code: string
  children?: AssetClassifyOptions[]
}
export type AssetClassifyAssetTree = {
  value: number
  label: string
  code: string
  disabled: boolean
  children?: AssetClassifyAssetTree[]
}

function generateOptions(data: AssetClassify.ResAssetClassifyTree[]): AssetClassifyOptions[] {
  return data.map((item) => ({
    value: item.id,
    label: item.label,
    code: item.code,
    children: item.hasChild && Array.isArray(item.children) ? generateOptions(item.children) : [],
  }))
}
function _generateOptions(data: AssetClassify.ResAssetClassifyTree[]): AssetClassifyAssetTree[] {
  return data.map((item) => ({
    value: item.id,
    label: item.label,
    code: item.code,
    disabled: item.hasChild ? false : item.assetTag !== 2,
    children: item.hasChild && Array.isArray(item.children) ? _generateOptions(item.children) : [],
  }))
}

export function useAssetClassifyApi() {
  const [assetClassifyTree, setAssetClassifyTree] = useState<AssetClassify.ResAssetClassifyTree[]>(
    [],
  )
  const [assetClassifyAssetTree, setAssetClassifyAssetTree] = useState<AssetClassifyAssetTree[]>([])
  const [assetClassifyOptions, setAssetClassifyOptions] = useState<AssetClassifyOptions[]>([])
  /** 查询资产分类-树形结构 */
  const { run: getAssetClassifyTree, loading } = useRequest(async (params: AssetClassify.ReqAssetClassifyTree) => {
    try {
      const res = await AssetClassify.getAssetClassifyTreeApi(params)
      const { code, data } = res
      if (code === 200) {
        setAssetClassifyTree(reconcile(data))
        setAssetClassifyAssetTree(_generateOptions(data))
        setAssetClassifyOptions(generateOptions(data))
      }
    } catch (error) {}
  }, { manual: true })
  /** 新增资产分类 */
  const addAssetClassify = useRequest(
    async (params: AssetClassify.ReqAddAssetClassify, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetClassify.addAssetClassifyApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 编辑资产分类 */
  const editAssetClassify = useRequest(
    async (params: AssetClassify.ReqEditAssetClassify, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetClassify.editAssetClassifyApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 删除资产分类 */
  const deleteAssetClassify = useCallback(
    async (params: AssetClassify.ReqDeleteAssetClassify, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetClassify.deleteAssetClassifyApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  /** 导入资产分类 */
  const importAssetClassify = useCallback(
    async (params: { file: File }, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetClassify.importAssetClassifyApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  return {
    loading,
    assetClassifyAssetTree,
    assetClassifyTree,
    assetClassifyOptions,
    getAssetClassifyTree,
    addAssetClassify,
    editAssetClassify,
    deleteAssetClassify,
    importAssetClassify,
  }
}

export function useFormConfigApi() {
  const [allSelectedFields, setAllSelectedFields] = useState<AssetClassify.ResFields[]>([])
  const [lastIndex, setLastIndex] = useState<number>(0)
  /** 查询已选字段列表 */
  const { run: getSelectedFields, loading } = useRequest(async (params: AssetClassify.ReqSelectedFields) => {
    try {
      const res = await AssetClassify.getSelectedFieldsApi(params)
      const { code, data } = res
      if (code === 200) {
        const attachmentList = data.filter((item) => item.type === 5)
        const otherList = data.filter((item) => item.type !== 5)
        setLastIndex(otherList.length - 1)
        setAllSelectedFields(
          [...otherList, ...attachmentList].map((item, index) => ({
            ...item,
            index,
          })),
        )
      }
    } catch (error) {}
  }, { manual: true })

  const [defFieldsTypeList, setDefFieldsTypeList] = useState<AssetClassify.RestDefaultFieldsType[]>(
    [],
  )
  /** 查询默认类型列表 */
  const getDefaultFieldsType = useCallback(async () => {
    try {
      const res = await AssetClassify.getDefaultFieldsTypeApi()
      const { code, data } = res
      if (code === 200) {
        setDefFieldsTypeList(data)
      }
    } catch (error) {}
  }, [])

  const [defaultFields, setDefaultFields] = useState<AssetClassify.ResFields[]>([])
  /** 根据默认类型查询默认字段列表 */
  const getDefaultFields = useCallback(async (params: AssetClassify.ReqDefaultFields) => {
    try {
      const res = await AssetClassify.getDefaultFieldsApi(params)
      const { code, data } = res
      if (code === 200) {
        setDefaultFields(data)
      }
    } catch (error) {}
  }, [])

  const [customFields, setCustomFields] = useState<AssetClassify.ResFields[]>([])
  /** 查询自定义字段列表 */
  const getCustomFields = useCallback(async (params: AssetClassify.ReqCustomFields) => {
    try {
      const res = await AssetClassify.getCustomFieldsApi(params)
      const { code, data } = res
      if (code === 200) {
        setCustomFields(data)
      }
    } catch (error) {}
  }, [])

  const [fieldTypeList, setFieldTypeList] = useState<OptionsType[]>([])
  /** 查询字段类型列表 */
  const getFieldsTypeList = useCallback(async () => {
    try {
      const res = await AssetClassify.getFieldsTypeApi()
      const { code, data } = res
      if (code === 200) {
        setFieldTypeList(
          data.map((item) => ({
            label: item.constantsName,
            value: +item.constantsValue,
          })),
        )
      }
    } catch (error) {}
  }, [])

  /** 新增自定义字段 */
  const addCustomFields = useCallback(
    async (params: AssetClassify.ReqAddCustomFields, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetClassify.addCustomFieldsApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  /** 编辑自定义字段 */
  const editCustomFields = useCallback(
    async (params: AssetClassify.ReqEditCustomFields, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetClassify.editCustomFieldsApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  /** 删除自定义字段 */
  const deleteCustomFields = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetClassify.deleteCustomFieldsApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  /** 新增选定字段 */
  const addSelectedFields = useRequest(
    async (params: AssetClassify.ReqAddSelectedFields, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetClassify.addSelectedFieldsApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  /** 编辑选定字段 */
  const editSelectedFields = useRequest(
    async (params: AssetClassify.ReqEditSelectedFields, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetClassify.editSelectedFieldsApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  /** 删除选定字段  */
  const deleteSelectedFields = useCallback(
    async (params: AssetClassify.ReqDeleteSelectedFields, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetClassify.deleteSelectedFieldsApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  return {
    loading,
    getSelectedFields,
    allSelectedFields,
    lastIndex,
    getDefaultFieldsType,
    defFieldsTypeList,
    defaultFields,
    getDefaultFields,
    customFields,
    getCustomFields,
    fieldTypeList,
    getFieldsTypeList,
    addCustomFields,
    editCustomFields,
    deleteCustomFields,
    addSelectedFields,
    editSelectedFields,
    deleteSelectedFields,
  }
}

export function useAssetClassifyExtraFields() {
  const [extraFields, setExtraFields] = useState<AssetClassify.ResAssetExtraField[]>([])
  /** 查询额外字段列表 */
  const getExtraFieldByClassificationId = useCallback(
    async (params: { classificationId: number }) => {
      try {
        const res = await AssetClassify.getExtraFieldByClassificationIdApi(params)
        const { code, data } = res
        if (code === 200) {
          setExtraFields(data)
        }
      } catch (error) {}
    },
    [],
  )
  return {
    extraFields,
    getExtraFieldByClassificationId,
  }
}
