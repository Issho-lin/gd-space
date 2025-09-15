/*
 * @Author: liuyue
 * @Date: 2023-07-06 14:53:38
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-13 17:31:29
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { StashClassify } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

function reconcile(
  data: StashClassify.ResStashClassifyTree[],
): StashClassify.ResStashClassifyTree[] {
  return data.map((item) => ({
    ...item,
    key: item.id,
    title: item.classificationName,
    children: item.hasChild && Array.isArray(item.children) ? reconcile(item.children) : null,
  }))
}
export type AssetClassifyOptions = {
  value: number
  label: string
  code: string
  children?: AssetClassifyOptions[]
}

export function useStashClassifyApi() {
  const [stashClassifyTree, setStashClassifyTree] = useState<StashClassify.ResStashClassifyTree[]>(
    [],
  )
  /** 查询资产分类-树形结构 */
  const { run: getStashClassifyTree, loading } = useRequest(async (param: { classificationName?: string }) => {
    try {
      const res = await StashClassify.getStashClassifyTreeApi(param)
      const { code, data } = res
      if (code === 200) {
        setStashClassifyTree(reconcile(data))
      }
    } catch (error) {}
  }, { manual: true })
  /** 新增资产分类 */
  const addStashClassify = useRequest(
    async (params: StashClassify.ReqAddStashClassify, onSuccess?: VoidFunction) => {
      try {
        const res = await StashClassify.addStashClassifyApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 编辑资产分类 */
  const editStashClassify = useRequest(
    async (params: StashClassify.ReqEditStashClassify, onSuccess?: VoidFunction) => {
      try {
        const res = await StashClassify.editStashClassifyApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 删除资产分类 */
  const deletStashClassify = useCallback(
    async (params: StashClassify.ReqDeleteStashClassify, onSuccess?: VoidFunction) => {
      try {
        const res = await StashClassify.deleteStashClassifyApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  /** 编辑资产分类 */
  const setStashDormancy = useRequest(
    async (params: StashClassify.setStashDormancy, onSuccess?: VoidFunction) => {
      try {
        const res = await StashClassify.setStashDormancyApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  return {
    loading,
    stashClassifyTree,
    getStashClassifyTree,
    addStashClassify,
    editStashClassify,
    deletStashClassify,
    setStashDormancy,
  }
}
