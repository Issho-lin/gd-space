/*
 * @Author: linqibin
 * @Date: 2023-08-09 17:31:02
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-11 10:20:24
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { KnowledgeBaseCategory } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useKnowledgeBaseCategoryApi() {
  const [knowledgeBaseCategoryTree, setKnowledgeBaseCategoryTree] = useState<
    KnowledgeBaseCategory.ResKnowledgeBaseCategoryTree[]
  >([])
  const getKnowledgeBaseCategoryTree = useCallback(
    async (params: KnowledgeBaseCategory.ReqKnowledgeBaseCategoryTree) => {
      try {
        const res = await KnowledgeBaseCategory.getKnowledgeBaseCategoryTreeApi(params)
        const { code, data } = res
        if (code === 200) {
          setKnowledgeBaseCategoryTree(data)
        }
      } catch (error) {}
    },
    [],
  )

  const addKnowledgeBaseCategory = useRequest(
    async (params: KnowledgeBaseCategory.ReqAddKnowledgeBaseCategory, onSuccess?: VoidFunction) => {
      try {
        const res = await KnowledgeBaseCategory.addKnowledgeBaseCategoryApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const [knowledgeBaseCategoryDetail, setKnowledgeBaseCategoryDetail] =
    useState<KnowledgeBaseCategory.ResKnowledgeBaseCategoryDetail>()
  const getKnowledgeBaseCategoryDetail = useCallback(async (params: { id: number }) => {
    try {
      const res = await KnowledgeBaseCategory.getKnowledgeBaseCategoryDetailApi(params)
      const { code, data } = res
      if (code === 200) {
        setKnowledgeBaseCategoryDetail(data)
      }
    } catch (error) {}
  }, [])

  const deleteKnowledgeBaseCategory = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await KnowledgeBaseCategory.deleteKnowledgeBaseCategoryApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  return {
    knowledgeBaseCategoryTree,
    getKnowledgeBaseCategoryTree,
    addKnowledgeBaseCategory,
    knowledgeBaseCategoryDetail,
    getKnowledgeBaseCategoryDetail,
    deleteKnowledgeBaseCategory,
  }
}
