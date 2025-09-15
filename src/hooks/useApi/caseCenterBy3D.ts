/*
 * @Author: liuyue
 * @Date: 2024-12-26 15:05:25
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-31 11:02:51
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { useCallback, useState } from 'react'
import { useRequest } from 'ahooks'
import { CaseCenterBy3D } from '@api'

/** BS案例*/
export function useBsCaseApi() {
  const [bsCaseList, setBsCaseList] = useState<CaseCenterBy3D.CaseInfo[]>([])

  /** 分页获取 */
  const { run: fetchListBsCase, loading } = useRequest(
    async (params: { caseType?: string }) => {
      try {
        const res: any = await CaseCenterBy3D.fetchListBsCaseApi(params)
        const { code, data } = res
        if (code === 200) {
          setBsCaseList(data || [])
        }
      } catch (error) {}
    },
    { manual: true },
  )
  /** 新增 */
  const { run: dispatchAddBsCase } = useRequest(
    async (params: CaseCenterBy3D.AddOrUpdateCaseParams, onSuccess?: () => void) => {
      try {
        const res = await CaseCenterBy3D.dispatchAddBsCaseApi(params)
        const { code } = res
        if (code) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  /** 编辑 */
  const { run: dispatchUpdateBsCase } = useRequest(
    async (params: CaseCenterBy3D.AddOrUpdateCaseParams, onSuccess?: () => void) => {
      try {
        const res = await CaseCenterBy3D.dispatchUpdataBsCaseApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  /** 删除 */
  const dispatchDelBsCase = useCallback(async (params: { id: number }, onSuccess?: () => void) => {
    try {
      const res = await CaseCenterBy3D.deleteBsCaseApi(params)
      const { code } = res
      if (code === 200) {
        onSuccess?.()
      }
    } catch (error) {}
  }, [])

  return {
    bsCaseList,
    fetchListBsCase,
    dispatchAddBsCase,
    dispatchUpdateBsCase,
    dispatchDelBsCase,
  }
}

/** CS案例*/
export function useCsCaseApi() {
  const [csCaseList, setCsCaseList] = useState<CaseCenterBy3D.CaseInfo[]>([])
  const [queueId, setQueueId] = useState<number>()
  const [queueInfo, setQueueInfo] = useState<CaseCenterBy3D.FindCurrentQueueInfo>()

  /** 分页获取 */
  const { run: fetchListCsCase, loading } = useRequest(
    async (params: { caseType?: string }) => {
      try {
        const res: any = await CaseCenterBy3D.fetchListCsCaseApi(params)
        const { code, data } = res
        if (code === 200) {
          setCsCaseList(data || [])
        }
      } catch (error) {}
    },
    { manual: true },
  )
  /** 新增 */
  const { run: dispatchAddCsCase } = useRequest(
    async (params: CaseCenterBy3D.AddOrUpdateCaseParams, onSuccess?: () => void) => {
      try {
        const res = await CaseCenterBy3D.dispatchAddCsCaseApi(params)
        const { code } = res
        if (code) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  /** 编辑 */
  const { run: dispatchUpdateCsCase } = useRequest(
    async (params: CaseCenterBy3D.AddOrUpdateCaseParams, onSuccess?: () => void) => {
      try {
        const res = await CaseCenterBy3D.dispatchUpdataCsCaseApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  /** 删除 */
  const dispatchDelCsCase = useCallback(async (params: { id: number }, onSuccess?: () => void) => {
    try {
      const res = await CaseCenterBy3D.deleteCsCaseApi(params)
      const { code } = res
      if (code === 200) {
        onSuccess?.()
      }
    } catch (error) {}
  }, [])

  /** 创建排队记录 */
  const { run: createCsQueueDetail } = useRequest(
    async (params: { caseId: number }, onSuccess?: () => void) => {
      try {
        const res = await CaseCenterBy3D.createCsQueueDetailApi(params)
        const { code, data } = res
        if (code === 200) {
          setQueueId(data?.id)
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  /** 查看当前窗口排队情况 */
  const { run: findCurrentQueue } = useRequest(
    async (params: { caseId: number; id: number }, onSuccess?: () => void) => {
      try {
        const res = await CaseCenterBy3D.findCurrentQueueApi(params)
        const { code, data } = res
        if (code === 200) {
          setQueueInfo(data)
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  /** 取消排队或结束播放 */
  const cancelQueue = useCallback(async (params: { id: number }, onSuccess?: () => void) => {
    try {
      const res = await CaseCenterBy3D.cancelQueueApi(params)
      const { code } = res
      if (code === 200) {
        onSuccess?.()
      }
    } catch (error) {}
  }, [])

  return {
    csCaseList,
    fetchListCsCase,
    dispatchAddCsCase,
    dispatchUpdateCsCase,
    dispatchDelCsCase,
    cancelQueue,
    findCurrentQueue,
    createCsQueueDetail,
    queueId,
    setQueueId,
    queueInfo,
    setQueueInfo,
  }
}
