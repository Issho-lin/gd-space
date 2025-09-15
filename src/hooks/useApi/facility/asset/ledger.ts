import { AssetLedger } from '@/api/facility'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
import { message } from 'antd'
import { useCallback, useState } from 'react'

type CategoryTree = {
  key: string
  title: string
  categoryId: string
  categoryName: string
  children: {
    key: string
    title: string
    categoryId: string
    categoryName: string
    subCategoryId: string
    subCategoryName: string
  }[]
}

export function useAssetDeviceApi() {
  const [productCategoryTree, setProductCategoryTree] = useState<CategoryTree[]>([])
  /** 查询产品分类树 */
  const getProductCategoryTree = useCallback(async () => {
    try {
      const res = await AssetLedger.getProductCategoryApi()
      const { code, data } = res
      if (code === 200) {
        console.log(data)
        setProductCategoryTree(
          data.map((item) => ({
            ...item,
            title: item.categoryName,
            key: item.categoryId,
            children: item.subCategoryList.map((subItem) => ({
              ...subItem,
              title: subItem.subCategoryName,
              key: subItem.subCategoryId,
            })),
          })),
        )
      }
    } catch (error) {}
  }, [])

  const [deviceList, setDeviceList] = useState<AssetLedger.ResDevice[]>([])
  /** 根据产品分类和项目信息查询所有设备 */
  const getDeviceByCategoryAndProject = useCallback(
    async (params: AssetLedger.ReqDeviceByCategoryAndProject) => {
      try {
        const res = await AssetLedger.getDeviceByCategoryAndProjectApi(params)
        const { code, data } = res
        if (code === 200) {
          setDeviceList(data)
        } else {
          setDeviceList([])
          message.warning(res.message)
        }
      } catch (error) {}
    },
    [],
  )

  /** 根据设备id或者台账id删除关联设备 */
  const deleteAssetDevice = useCallback(
    async (params: AssetLedger.ReqDeleteRelatedDevice, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetLedger.deleteRelatedDeviceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  return {
    productCategoryTree,
    getProductCategoryTree,
    getDeviceByCategoryAndProject,
    deviceList,
    deleteAssetDevice,
  }
}
export function useAssetSpareApi() {
  const [spareList, setSpareList] = useState<AssetLedger.ResMaterialStock[]>([])
  const getSpareByCategoryAndProject = useCallback(async (params: AssetLedger.ReqMaterialStock) => {
    try {
      const res = await AssetLedger.fetchMaterialStockApi(params)
      const { code, data } = res
      if (code === 200) {
        setSpareList(data.filter(item => Number(item.stockQty) > 0))
      } else {
        setSpareList([])
        message.warning(res.message)
      }
    } catch (error) {}
  }, [])
  return { spareList, getSpareByCategoryAndProject }
}

export function useAssetLedgerApi() {
  const [ledgerPages, setLedgerPages] = useState<AssetLedger.ResAssetLedgerPage[]>([])
  const [total, setTotal] = useState(0)
  /** 查询设备台账列表 */
  const { run: getAssetLedgerPage, loading } = useRequest(async (params: AssetLedger.ReqAssetLedgerPage) => {
    try {
      const res = await AssetLedger.getAssetLedgerPageApi(params)
      const { code, data } = res
      if (code === 200) {
        setLedgerPages(data.data)
        setTotal(data.total)
      } else {
        setLedgerPages([])
        message.warning(res.message)
      }
    } catch (error) {}
  }, { manual: true })
  /** 根据id删除设备台账 */
  const deleteAssetLedger = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetLedger.deleteAssetLedgerApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          return true
        } else {
          return false
        }
      } catch (error) {
        return false
      }
    },
    [],
  )
  /** 修改设备状态 */
  const changeAssetDeviceStatus = useRequest(
    async (params: AssetLedger.ReqChangeAssetDeviceStatus, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetLedger.changeAssetDeviceStatusApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          return true
        } else {
          return false
        }
      } catch (error) {
        return false
      }
    },
    { manual: true }
  )
  /** 新增设备台账 */
  const addAssetLedger = useRequest(
    async (params: AssetLedger.ReqAddAssetLedger, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetLedger.addAssetLedgerApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          return true
        } else {
          return false
        }
      } catch (error) {
        return false
      }
    },
    { manual: true }
  )
  /** 修改设备台账 */
  const updateAssetLedger = useRequest(
    async (params: AssetLedger.ReqUpdateAssetLedger, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetLedger.updateAssetLedgerApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          return true
        } else {
          return false
        }
      } catch (error) {
        return false
      }
    },
    { manual: true }
  )

  /** 导出设备台账数据 */
  const exportAssetLedger = useRequest(async (params: AssetLedger.ReqExportLedger) => {
    try {
      const res: any = await AssetLedger.exportAssetLedgerApi(params)
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, { manual: true })

  return {
    setLedgerPages,
    ledgerPages,
    loading,
    getAssetLedgerPage,
    total,
    deleteAssetLedger,
    changeAssetDeviceStatus,
    addAssetLedger,
    updateAssetLedger,
    exportAssetLedger,
  }
}

export function useAssetLedgerDetail() {
  const [ledgerBaseInfo, setLedgerBaseInfo] = useState<AssetLedger.ResAssetLedgerBaseInfo>()
  /** 查询设备台账基本信息 */
  const { runAsync: getAssetLedgerBaseInfo, loading: baseLoading } = useRequest(async (params: { id: number }) => {
    try {
      const res = await AssetLedger.getAssetLedgerBaseInfoApi(params)
      const { code, data } = res
      if (code === 200) {
        setLedgerBaseInfo(data)
        return data
      } else {
        return null
      }
    } catch (error) {
      return null
    }
  }, { manual: true })

  const [baseInfoChangeRecordList, setBaseInfoChangeRecordList] = useState<
    AssetLedger.ResAssetLedgerAdjustRecord['baseInfoChangeRecordList']
  >([])
  const [extendInfoChangeRecordList, setExtendInfoChangeRecordList] = useState<
    AssetLedger.ResAssetLedgerAdjustRecord['extendInfoChangeRecordList']
  >([])
  const [relatedDeviceChangeRecordList, setRelatedDeviceChangeRecordList] = useState<
    AssetLedger.ResAssetLedgerAdjustRecord['relatedDeviceChangeRecordList']
  >([])
  const [relatedSparePartsChangeRecordList, setRelatedSparePartsChangeRecordList] = useState<
    AssetLedger.ResAssetLedgerAdjustRecord['relatedSparePartsChangeRecordList']
  >([])

  /** 查询调整记录 */
  const { runAsync: getAssetLedgerAdjustRecord, loading: recordLoading } = useRequest(async (params: { id: string }) => {
    try {
      const res = await AssetLedger.getAssetLedgerAdjustRecordApi(params)
      const { code, data } = res
      if (code === 200) {
        console.log(data)
        setBaseInfoChangeRecordList(data.baseInfoChangeRecordList)
        setExtendInfoChangeRecordList(data.extendInfoChangeRecordList)
        setRelatedDeviceChangeRecordList(data.relatedDeviceChangeRecordList)
        setRelatedSparePartsChangeRecordList(data.relatedSparePartsChangeRecordList)
        return data
      } else {
        return null
      }
    } catch (error) {
      return null
    }
  }, { manual: true })
  return {
    ledgerBaseInfo,
    baseLoading,
    getAssetLedgerBaseInfo,
    getAssetLedgerAdjustRecord,
    recordLoading,
    baseInfoChangeRecordList,
    extendInfoChangeRecordList,
    relatedDeviceChangeRecordList,
    relatedSparePartsChangeRecordList,
  }
}

export function useAssetLedgerList() {
  const [assetLedgerList, setAssetLedgerList] = useState<AssetLedger.ResAssetLedgerList[]>([])

  const getAssetLedgerList = useCallback(async (params: AssetLedger.ReqAssetLedgerList) => {
    try {
      const res = await AssetLedger.getAssetLedgerListApi(params)
      const { code, data } = res
      if (code === 200) {
        setAssetLedgerList(data)
      }
    } catch (error) {}
  }, [])

  return {
    assetLedgerList,
    getAssetLedgerList,
  }
}

export function useAssetLedgerOpsApi() {
  const [assetWorkOrderList, setAssetWorkOrderList] = useState<AssetLedger.ResAssetWorkOrderList[]>(
    [],
  )

  const { run: getAssetWorkOrderListById, loading } = useRequest(
    async (params: AssetLedger.ReqAssetWorkOrderListById) => {
      try {
        const res = await AssetLedger.getAssetWorkOrderListByIdApi(params)
        const { code, data } = res
        if (code === 200) {
          setAssetWorkOrderList(data)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  return {
    loading,
    assetWorkOrderList,
    getAssetWorkOrderListById,
  }
}
