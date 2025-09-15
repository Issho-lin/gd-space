/*
 * @Author: liuyue
 * @Date: 2023-07-05 15:15:11
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-17 16:13:59
 * @Description: 库存物料
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { StashMaterielInventory } from '@/api/facility'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'

export function useMaterielInventoryApi() {
  const [total, setTotal] = useState(0)
  const [materielPages, setMaterielPages] = useState([])
  /** 分页 */
  const { run: fetchMaterielPages, loading } = useRequest(async (params: StashMaterielInventory.MaterielPage) => {
    try {
      const res: any = await StashMaterielInventory.fetchMaterielPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setMaterielPages(data.data)
      }
    } catch (error) {}
  }, { manual: true })
  /** 编辑 */
  const dispatchUpdataMateriel = useRequest(
    async (params: StashMaterielInventory.UpdateMateriel, onSuccess?: VoidFunction) => {
      try {
        const res = await StashMaterielInventory.updateMaterielApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  //查询锁定数量
  const [lockNumData, setLockNumData] = useState([])
  const fetchLockNum = useCallback(async (params: { stockId: number }) => {
    try {
      const res: any = await StashMaterielInventory.fetchLockNum(params)
      const { code } = res
      if (code === 200) {
        setLockNumData(res.data || [])
      }
    } catch (error) {}
  }, [])

  const exportMateriel = useRequest(async (params: StashMaterielInventory.MaterielFilter) => {
    try {
      const res: any = await StashMaterielInventory.exportMaterielApi(params)
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, { manual: true })

  const [materielStatistics, setMaterielStatistics] = useState(0)
  const fetchMaterielStatisticsApi = useCallback(
    async (params: StashMaterielInventory.MaterielFilter) => {
      try {
        const res: any = await StashMaterielInventory.fetchMaterielStatisticsApi(params)
        const { code } = res
        if (code === 200) {
          return setMaterielStatistics(res.data)
        }
      } catch (error) {}
    },
    [],
  )

  return {
    total,
    loading,
    materielPages,
    setMaterielPages,
    fetchMaterielPages,
    dispatchUpdataMateriel,
    exportMateriel,
    lockNumData,
    fetchLockNum,
    materielStatistics,
    fetchMaterielStatisticsApi,
  }
}
