/*
 * @Author: liuyue
 * @Date: 2023-06-14 14:41:38
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-19 14:08:29
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { AssetStatus } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useStatus() {
  const [statusList, setStatusList] = useState([])
  const [total, setTotal] = useState(0)

  const { run: fetchStatusList, loading } = useRequest(async (params: AssetStatus.StatusPage) => {
    try {
      const res: any = await AssetStatus.fetchStatusPageApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data?.total || 0)
        setStatusList(data?.records || [])
      }
    } catch (error) {}
  }, { manual: true })

  const AddStatus = useRequest(async (params: AssetStatus.AddStatus, onSuccess: () => void) => {
    try {
      const res: any = await AssetStatus.AddStatusApi(params)
      const { code } = res
      if (code === 200) {
        onSuccess()
      }
    } catch (error) {}
  }, { manual: true })

  const UpdataStatus = useRequest(
    async (params: AssetStatus.UpdataStatus, onSuccess: () => void) => {
      try {
        const res: any = await AssetStatus.UpdataStatusApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const DeleteStatus = useCallback(
    async (params: AssetStatus.DeleteStatus, onSuccess: () => void) => {
      try {
        const res: any = await AssetStatus.DeleteStatusApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess()
        }
      } catch (error) {}
    },
    [],
  )

  const [statusConfigList, setStatusConfigList] = useState([])

  const { run: fetchStatusConfig, loading: configLoading } = useRequest(async (params: { assetStatusId: number }) => {
    try {
      const res: any = await AssetStatus.fetchStatusConfigApi(params)
      const { data, code } = res
      if (code === 200) {
        setStatusConfigList(data)
      }
    } catch (error) {}
  }, { manual: true })

  const UpdateStatusConfig = useRequest(
    async (params: AssetStatus.UpdateStatusConfig, onSuccess: () => void) => {
      try {
        const res: any = await AssetStatus.UpdateStatusConfigApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  return {
    statusList,
    total,
    loading,
    fetchStatusList,
    AddStatus,
    UpdataStatus,
    DeleteStatus,
    statusConfigList,
    configLoading,
    setStatusConfigList,
    fetchStatusConfig,
    UpdateStatusConfig,
  }
}

export function useAssetStatusList() {
  const [assetStatusList, setAssetStatusList] = useState<OptionsType[]>([])
  // 获取资产状态列表
  const fetchAssetStatusList = useCallback(async () => {
    try {
      const res = await AssetStatus.fetchStatusListApi()
      const { data, code } = res
      if (code === 200) {
        setAssetStatusList(
          data.map((item) => ({
            label: item.assetStatus,
            value: item.id,
            code: item.number,
          })),
        )
      }
    } catch (error) {}
  }, [])

  const [assetStatusConfig, setAssetStatusConfig] = useState<AssetStatus.ResAssetStatusConfig[]>([])
  /** 查看配置 */
  const fetchStatusConfig = useCallback(async (params: { assetStatusId: number }) => {
    try {
      const res = await AssetStatus.fetchStatusConfigListApi(params)
      const { data, code } = res
      if (code === 200) {
        setAssetStatusConfig(data)
      }
    } catch (error) {}
  }, [])
  return {
    fetchAssetStatusList,
    assetStatusList,
    fetchStatusConfig,
    assetStatusConfig,
    setAssetStatusConfig,
  }
}
