/*
 * @Author: linqibin
 * @Date: 2023-06-26 16:50:43
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-11 08:50:46
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { AssetSupplier } from '@/api/facility'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
import { message } from 'antd'
import { useCallback, useEffect, useState } from 'react'

export function useAssetSupplierList() {
  const [supplierList, setSupplierList] = useState<AssetSupplier.ResSupplier[]>([])

  const getSupplierList = useCallback(async () => {
    try {
      const res = await AssetSupplier.getSupplierListApi()
      const { code, data } = res
      if (code === 200) {
        setSupplierList(data)
      }
    } catch (error) {}
  }, [])

  return {
    supplierList,
    getSupplierList,
  }
}

export function useAssetSupplierApi() {
  const [supplierPage, setSupplierPage] = useState<AssetSupplier.ResSupplierPage[]>([])
  const [total, setTotal] = useState(0)
  /** 分页查询 */
  const { run: getSupplierPage, loading } = useRequest(async (params: AssetSupplier.ReqSupplierPage) => {
    try {
      const res = await AssetSupplier.getSupplierPageApi(params)
      const { code, data } = res
      if (code === 200) {
        setSupplierPage(data.data)
        setTotal(data.total)
      }
    } catch (error) {}
  }, { manual: true })
  /** 启用/禁用 */
  const enableSupplier = useRequest(
    async (params: AssetSupplier.ReqEnableSupplier, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetSupplier.enableSupplierApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 新增/编辑 */
  const addOrEditSupplier = useRequest(
    async (params: AssetSupplier.ReqSaveSupplier, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetSupplier.saveSupplierApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 导出 */
  const exportSupplier = useCallback(async (params: AssetSupplier.ReqSupplierPage) => {
    try {
      const res = await (<any>AssetSupplier.exportSupplierApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, [])
  /** 下载导入模板 */
  const downloadTemplate = useCallback(async () => {
    try {
      const res = await (<any>AssetSupplier.downloadTemplateApi())
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, [])
  /** 导入 */
  const importSupplier = useCallback(async (params: { file: File }, onSuccess?: VoidFunction) => {
    try {
      const res = await (<any>AssetSupplier.importSupplierApi(params))
      console.log(res)
      if (res.data instanceof Blob) {
        message.warning('导入出错，详情请看错误信息文件')
        downloadExcel(res as any)
        return
      }
      const { code } = res
      console.log(res)
      if (code === 200) {
        onSuccess?.()
      }
    } catch (error) {}
  }, [])
  /** 删除供应商 */
  const deleteSupplier = useCallback(async (params: { id: number }, onSuccess?: VoidFunction) => {
    try {
      const res = await AssetSupplier.deleteSupplierApi(params)
      const { code } = res
      if (code === 200) {
        onSuccess?.()
      }
    } catch (error) {}
  }, [])
  return {
    total,
    loading,
    supplierPage,
    getSupplierPage,
    enableSupplier,
    addOrEditSupplier,
    exportSupplier,
    downloadTemplate,
    importSupplier,
    deleteSupplier,
  }
}

export function useAssetSupplierDetail(id: number) {
  const [supplierDetail, setSupplierDetail] = useState<AssetSupplier.ResSupplierDetail>()
  /** 查询详情 */
  const { run: getSupplierDetail, loading } = useRequest(async (params: { id: number }) => {
    try {
      const res = await AssetSupplier.getSupplierDetailApi(params)
      const { code, data } = res
      if (code === 200) {
        setSupplierDetail(data)
      }
    } catch (error) {}
  }, { manual: true })

  useEffect(() => {
    if (!id) return
    getSupplierDetail({ id })
  }, [getSupplierDetail, id])

  return {
    loading,
    supplierDetail,
    getSupplierDetail,
  }
}

export function useAssetSupplierTypeList() {
  const [supplierTypeList, setSupplierTypeList] = useState<OptionsType[]>([])
  /** 查询所有供应商类型 */
  const getSupplierTypeList = useCallback(async () => {
    try {
      const res = await AssetSupplier.getSupplierTypeListApi()
      const { code, data } = res
      if (code === 200) {
        setSupplierTypeList(
          data.map((item) => ({
            label: item.typeName,
            value: item.id,
          })),
        )
      }
    } catch (error) {}
  }, [])
  return {
    supplierTypeList,
    getSupplierTypeList,
  }
}

export function useAssetSupplierTypeApi() {
  const [supplierTypePage, setSupplierTypePage] = useState<AssetSupplier.ResSupplierTypePage[]>([])
  const [total, setTotal] = useState(0)
  /** 分页查询 */
  const { run: getSupplierTypePage, loading } = useRequest(async (params: PageType) => {
    try {
      const res = await AssetSupplier.getSupplierTypePageApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setSupplierTypePage(data.data)
      }
    } catch (error) {}
  }, { manual: true })

  /** 新增编辑供应商类型 */
  const addOrEditSupplierType = useRequest(
    async (
      params: AssetSupplier.ReqAddSupplierType,
      onSuccess?: (type: 'add' | 'edit') => void,
    ) => {
      try {
        const res = await AssetSupplier.saveSupplierTypeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.(params.id ? 'edit' : 'add')
        }
      } catch (error) {}
    },
    { manual: true }
  )

  /** 删除供应商类型 */
  const deleteSupplierType = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetSupplier.deleteSupplierTypeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  return {
    supplierTypePage,
    total,
    loading,
    getSupplierTypePage,
    addOrEditSupplierType,
    deleteSupplierType,
  }
}
