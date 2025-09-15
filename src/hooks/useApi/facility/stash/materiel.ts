/*
 * @Author: liuyue
 * @Date:2023-07-07 17:10:29
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-12 11:53:17
 * @Description: 物料管理
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { StashMateriel } from '@/api/facility'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'

export function useMaterialApi() {
  const [total, setTotal] = useState(0)
  const [materialPages, setMaterialPages] = useState([])
  /** 分页 */
  const { run: fetchMaterialPages, loading } = useRequest(async (params: StashMateriel.MaterialPage) => {
    try {
      const res: any = await StashMateriel.fetchMaterialPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setMaterialPages(data.data)
      }
    } catch (error) {}
  }, { manual: true })
  /** 新增 编辑 */
  const dispatchAddOrUpdataMaterial = useRequest(
    async (params: StashMateriel.AddMaterial, onSuccess?: VoidFunction) => {
      try {
        const res = await StashMateriel.addMaterialApi(params)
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
        const res = await StashMateriel.deleteMaterialApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  /** 计量单位列表查询 */
  const [unitOptions, setUnitOptions] = useState([])
  /** 分页 */
  const fetchUnitOptions = useCallback(async () => {
    try {
      const res: any = await StashMateriel.fetchunitOpApi()
      const { code, data } = res
      if (code === 200) {
        setUnitOptions(data.map((item: any) => ({ label: item.unitName, value: item.id })))
      }
    } catch (error) {}
  }, [])

  /** 导出 **/
  const exportStashMaterielExcel = useCallback(
    async (params: StashMateriel.SearchMaterialParams) => {
      try {
        const res: any = await StashMateriel.exportMaterialApi(params)
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    [],
  )

  return {
    total,
    loading,
    materialPages,
    fetchMaterialPages,
    dispatchAddOrUpdataMaterial,
    dispathcDeleteMaterial,
    unitOptions,
    fetchUnitOptions,
    exportStashMaterielExcel,
  }
}

export function useMaterialStockList() {
  const [materialList, setMaterialList] = useState<StashMateriel.ResMaterialStock[]>([])
  const { run: getMaterialStockList, loading } = useRequest(async (params: StashMateriel.ReqMaterialStock) => {
    try {
      const res = await StashMateriel.fetchMaterialStockApi(params)
      const { code, data } = res
      if (code === 200) {
        setMaterialList(data)
      }
    } catch (error) {}
  }, { manual: true })
  return {
    materialList,
    loading,
    getMaterialStockList,
  }
}
