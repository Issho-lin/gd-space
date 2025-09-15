/*
 * @Author: linqibin
 * @Date: 2023-08-10 17:21:41
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-16 10:45:52
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { KnowledgeBaseRepo } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useKnowledgeBaseRepoApi() {
  const [total, setTotal] = useState(0)
  const [KnowledgeBasePages, setKnowledgeBasePages] = useState<
    KnowledgeBaseRepo.ResKnowledgeBasePages[]
  >([])

  const { run: getKnowledgeBasePages, loading } = useRequest(
    async (params: KnowledgeBaseRepo.ReqKnowledgeBasePages) => {
      try {
        const res = await KnowledgeBaseRepo.getKnowledgeBasePagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setKnowledgeBasePages(data.data)
          setTotal(data.total)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const deleteKnowledgeBase = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await KnowledgeBaseRepo.deleteKnowledgeBaseApi(params)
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
    KnowledgeBasePages,
    getKnowledgeBasePages,
    deleteKnowledgeBase,
  }
}

export function useKnowledgeBaseRepoDetailApi() {
  const [KnowledgeBaseDetail, setKnowledgeBaseDetail] =
    useState<KnowledgeBaseRepo.ResKnowledgeBaseDetail>()

  const getKnowledgeBaseDetail = useCallback(async (params: { id: number }) => {
    try {
      const res = await KnowledgeBaseRepo.getKnowledgeBaseDetailApi(params)
      const { code } = res
      if (code === 200) {
        setKnowledgeBaseDetail(res.data)
        return res.data
      }
    } catch (error) {}
  }, [])
  return {
    KnowledgeBaseDetail,
    getKnowledgeBaseDetail,
  }
}

export function useModifyKnowledgeBaseRepoApi() {
  const addKnowledgeBase = useRequest(
    async (params: KnowledgeBaseRepo.ReqAddKnowledgeBase, onSuccess?: VoidFunction) => {
      try {
        const res = await KnowledgeBaseRepo.addKnowledgeBaseApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const editKnowledgeBase = useRequest(
    async (params: KnowledgeBaseRepo.ReqEditKnowledgeBase, onSuccess?: VoidFunction) => {
      try {
        const res = await KnowledgeBaseRepo.editKnowledgeBaseApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  return {
    addKnowledgeBase,
    editKnowledgeBase,
  }
}
