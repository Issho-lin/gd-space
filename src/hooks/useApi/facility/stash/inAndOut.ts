/*
 * @Author: liuyue
 * @Date:2023-07-07 17:10:29
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 11:55:04
 * @Description: 出入库管理
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { StashInAndOut } from '@/api/facility'
import { downloadExcel } from '@/utils/file'
import { message } from 'antd'
import { useRequest } from 'ahooks'

export function useInOutBoundApi() {
  const [total, setTotal] = useState(0)
  const [inOutBoundPages, setInOutBoundPages] = useState([])
  /** 分页 */
  const { run: fetchInOutBoundPages, loading } = useRequest(async (params: StashInAndOut.InOutBoundPage) => {
    try {
      const res: any = await StashInAndOut.fetchInOutBoundPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setInOutBoundPages(data.data)
      }
    } catch (error) {}
  }, { manual: true })
  /** 新增 编辑 */
  const addInOutBound = useRequest(
    async (params: StashInAndOut.AddInOutBound, onSuccess?: VoidFunction) => {
      try {
        const res = await StashInAndOut.addInOutBoundApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 删除 */
  const dispathcDeletInOutBound = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await StashInAndOut.deleteInOutBoundApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  const [InOutBoundDetail, setInOutBoundDetail] = useState<any>({})
  /** 详情 */
  const fetchInOutBoundDetailPages = useCallback(async (params: { id: number }) => {
    try {
      const res: any = await StashInAndOut.fetchInOutBoundDetailApi(params)
      const { code, data } = res
      if (code === 200) {
        setInOutBoundDetail(data)
      }
    } catch (error) {}
  }, [])

  /**  审批 */
  const approveInOutBound = useRequest(
    async (params: { id: number; inOutBoundStatus: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await StashInAndOut.approveInOutBoundApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  // 出库仓库
  const [storehouseOptions, setStorehouseOptions] = useState<any>([])

  const [InBoundStorehouseOptions, setInBoundStorehouseOptions] = useState<any>([])

  const fetchStorehouseOptions = useCallback(async () => {
    try {
      const res: any = await StashInAndOut.fetchStorehouseApi()
      const { code, data } = res
      if (code === 200) {
        setStorehouseOptions(data)
      }
    } catch (error) {}
  }, [])

  /** 查询入库仓库 */
  const fetchInBoundStorehouseOptions = useCallback(async () => {
    try {
      const res: any = await StashInAndOut.fetchInBoundStorehouseApi()
      const { code, data } = res
      if (code === 200) {
        setInBoundStorehouseOptions(data)
      }
    } catch (error) {}
  }, [])

  /** 盘点物料相关 */
  const [material, setMaterial] = useState([])

  /**入库查询物料库存信息 */
  const { run: fetcInMaterialListApi, loading: inMaterialLoading } = useRequest(async (params: StashInAndOut.MaterialParams) => {
    try {
      const res: any = await StashInAndOut.fetcInMaterialListApi(params)
      const { code, data } = res
      if (code === 200) {
        setMaterial(data)
      }
    } catch (error) {}
  }, { manual: true })

  /**出库查询物料库存信息 */
  const { run: fetchOutMaterialList, loading: outMaterialLoading } = useRequest(async (params: StashInAndOut.MaterialParams) => {
    try {
      const res: any = await StashInAndOut.fetchOutMaterialListApi(params)
      const { code, data } = res
      if (code === 200) {
        setMaterial(data)
      }
    } catch (error) {}
  }, { manual: true })

  /** 导出盘点物料模板 */
  const downloadInventoryMaterialTemplate = useCallback(async () => {
    try {
      const res: any = await StashInAndOut.downloadInventoryMaterialTemplateApi()
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, [])

  /** 导入盘点物料 */
  const importInventoryMaterial = useCallback(
    async (params: StashInAndOut.ReqImportInventoryMaterial, onSuccess?: (data: any) => void) => {
      try {
        const res = await StashInAndOut.importInventoryMaterialApi(params)
        console.log(res)
        if (res.data instanceof Blob) {
          message.warning('导入出错，详情请看错误信息文件')
          downloadExcel(res as any)
          return
        }
        const { code, data } = res
        if (code === 200) {
          console.log(data)

          onSuccess?.(data)
        }
      } catch (error) {}
    },
    [],
  )

  return {
    total,
    loading,
    inOutBoundPages,
    fetchInOutBoundPages,
    addInOutBound,
    dispathcDeletInOutBound,
    storehouseOptions,
    fetchStorehouseOptions,
    material,
    setMaterial,
    fetchOutMaterialList,
    outMaterialLoading,
    fetcInMaterialListApi,
    inMaterialLoading,
    InOutBoundDetail,
    fetchInOutBoundDetailPages,
    approveInOutBound,
    downloadInventoryMaterialTemplate,
    importInventoryMaterial,
    InBoundStorehouseOptions,
    fetchInBoundStorehouseOptions,
  }
}
