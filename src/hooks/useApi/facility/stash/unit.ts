/*
 * @Author: liuyue
 * @Date: 2023-07-05 15:15:11
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-13 17:44:12
 * @Description: 计量单位
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { StashUnit } from '@/api/facility'
import { useRequest } from 'ahooks'

export function useUnitApi() {
  const [total, setTotal] = useState(0)
  const [unitPages, setUnitPages] = useState([])
  /** 分页 */
  const { run: fetchUnitPages, loading } = useRequest(async (params: StashUnit.UnitPage) => {
    try {
      const res: any = await StashUnit.fetchUnitPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setUnitPages(data.data)
      }
    } catch (error) {}
  }, { manual: true })
  /** 新增 编辑 */
  const dispatchAddOrUpdataUnit = useRequest(
    async (params: StashUnit.AddUnit, onSuccess?: VoidFunction) => {
      try {
        const res = await StashUnit.addUnitApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 删除 */
  const dispathcDeleteUnit = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await StashUnit.deleteUnitApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  return {
    total,
    loading,
    unitPages,
    fetchUnitPages,
    dispatchAddOrUpdataUnit,
    dispathcDeleteUnit,
  }
}
