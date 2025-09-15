/*
 * @Author: liuyue
 * @Date: 2023-07-05 15:15:11
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-11 10:07:13
 * @Description: 仓库管理
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { StashManage } from '@/api/facility'
import { useRequest } from 'ahooks'

export function useStashApi() {
  const [total, setTotal] = useState(0)
  const [stashPages, setStashPages] = useState([])
  /** 分页 */
  const { run: fetchStashPages, loading } = useRequest(async (params: StashManage.StashPage) => {
    try {
      const res: any = await StashManage.fetchStashPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setStashPages(data.data)
      }
    } catch (error) {}
  }, { manual: true })
  /** 新增 编辑 */
  const dispatchAddOrUpdataStash = useRequest(
    async (params: StashManage.AddStash, onSuccess?: VoidFunction) => {
      try {
        const res = await StashManage.addStashApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 删除 */
  const dispatchDeleteStash = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await StashManage.deleteStashApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  /** 启用/停用阀值提醒  */
  const dispatchEnableThresholdRemind = useRequest(
    async (params: StashManage.enableThresholdRemind, onSuccess?: VoidFunction) => {
      try {
        const res = await StashManage.enableThresholdRemindApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  const [stashCode, setStashCode] = useState('')
  /** 分页 */
  const fetchStashCode = useCallback(async (params: StashManage.generateStorehouseCode) => {
    try {
      const res: any = await StashManage.generateStorehouseCodeApi(params)
      const { code, data } = res
      if (code === 200) {
        setStashCode(data)
      }
    } catch (error) {}
  }, [])

  return {
    total,
    loading,
    stashPages,
    fetchStashPages,
    dispatchAddOrUpdataStash,
    dispatchDeleteStash,
    dispatchEnableThresholdRemind,
    stashCode,
    fetchStashCode,
  }
}

export function useStashListByProject() {
  const [stashList, setStashList] = useState<StashManage.ResStash[]>([])
  const fetchStashListByProject = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await StashManage.fetchStashListByProjectApi(params)
      const { code, data } = res
      if (code === 200) {
        setStashList(data)
      }
    } catch (error) {}
  }, [])

  return {
    stashList,
    fetchStashListByProject,
  }
}
