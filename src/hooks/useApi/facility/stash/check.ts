/*
 * @Author: liuyue
 * @Date:2023-07-07 17:10:29
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 16:18:22
 * @Description: 物料管理
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { StashCheck } from '@/api/facility'
import { downloadExcel } from '@/utils/file'
import { message } from 'antd'
import { useRequest } from 'ahooks'

export function useInventoryPlanApi() {
  const [total, setTotal] = useState(0)
  const [inventoryPlanPages, setInventoryPlanPages] = useState([])
  /** 分页 */
  const { run: fetchInventoryPlanPages, loading } = useRequest(async (params: StashCheck.InventoryPlanPage) => {
    try {
      const res: any = await StashCheck.fetchInventoryPlanPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setInventoryPlanPages(data.data)
      }
    } catch (error) {}
  }, { manual: true })
  /** 新增 编辑 */
  const addOrUpdataInventoryPlan = useRequest(
    async (params: StashCheck.AddInventoryPlan, onSuccess?: VoidFunction) => {
      try {
        const res = await StashCheck.addInventoryPlanApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 删除 */
  const dispathcDeleteMaterial = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await StashCheck.deleteInventoryPlanApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  /** 启动 */
  const dispathStartInventoryPlan = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await StashCheck.startInventoryPlanApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    []
  )
  /** 审批 */
  const dispathApprovalInventoryPlan = useRequest(
    async (params: StashCheck.approvalInventoryPlan, onSuccess?: VoidFunction) => {
      try {
        const res = await StashCheck.approvalInventoryPlanApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  // 仓库
  const [storehouseOptions, setStorehouseOptions] = useState<any>([])

  const fetchStorehouseOptions = useCallback(async () => {
    try {
      const res: any = await StashCheck.fetchStorehouseApi()
      const { code, data } = res
      if (code === 200) {
        setStorehouseOptions(data)
      }
    } catch (error) {}
  }, [])

  /** 盘点物料相关 */
  const [inventoryMaterial, setInventoryMaterial] = useState([])
  const [materialTotal, setMaterialTotal] = useState(0)
  /** 分页 */
  const { run: fetchInventoryMaterial, loading: inventoryLoading } = useRequest(async (params: StashCheck.InventoryMaterialPage) => {
    try {
      const res: any = await StashCheck.fetchInventoryMaterialPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setInventoryMaterial(data.data)
        setMaterialTotal(data.total)
      }
    } catch (error) {}
  }, { manual: true })

  const [checkMaterial, setCheckMaterial] = useState([])
  /** 不分页 */
  const fetchInventoryMaterialList = useCallback(async (params: { inventoryPlanId: number }) => {
    try {
      const res: any = await StashCheck.fetchInventoryMaterialListApi(params)
      const { code, data } = res
      if (code === 200) {
        setCheckMaterial(data)
      }
    } catch (error) {}
  }, [])

  /** 导出 **/
  const exportInventoryMaterielExcel = useRequest(
    async (params: StashCheck.exportMaterialParams) => {
      try {
        const res: any = await StashCheck.exportInventoryMaterialApi(params)
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  /** 盘点功能暂存 */
  const stagingInventoryCheck = useCallback(
    async (params: StashCheck.InventoryCheck, onSuccess?: VoidFunction) => {
      try {
        const res = await StashCheck.stagingInventoryCheckApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  /** 提交盘点计划 */
  const submitInventoryCheck = useCallback(
    async (params: StashCheck.InventoryCheck, onSuccess?: VoidFunction) => {
      try {
        const res = await StashCheck.submitInventoryCheckApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  /** 导出盘点物料模板 */
  const downloadInventoryMaterialTemplate = useCallback(async () => {
    try {
      const res: any = await StashCheck.downloadInventoryMaterialTemplateApi()
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, [])

  /** 导入盘点物料 */
  const importInventoryMaterial = useCallback(
    async (
      params: StashCheck.ReqImportInventoryMaterial,
      onSuccess?: (data: StashCheck.ResImportInventoryMaterial['successData']) => void,
    ) => {
      try {
        const res = await StashCheck.importInventoryMaterialApi(params)
        if (res.data instanceof Blob) {
          message.warning('导入出错，详情请看错误信息文件')
          downloadExcel(res as any)
          return
        }
        const { code, data } = res
        console.log(res)
        if (code === 200) {
          if (data.successData?.length > 0) {
            onSuccess?.(data.successData)
          }
        }
      } catch (error) {}
    },
    [],
  )

  return {
    total,
    loading,
    inventoryPlanPages,
    fetchInventoryPlanPages,
    inventoryLoading,
    addOrUpdataInventoryPlan,
    dispathcDeleteMaterial,
    dispathStartInventoryPlan,
    dispathApprovalInventoryPlan,
    inventoryMaterial,
    materialTotal,
    fetchInventoryMaterial,
    exportInventoryMaterielExcel,
    storehouseOptions,
    fetchStorehouseOptions,
    checkMaterial,
    setCheckMaterial,
    fetchInventoryMaterialList,
    stagingInventoryCheck,
    submitInventoryCheck,
    downloadInventoryMaterialTemplate,
    importInventoryMaterial,
  }
}
