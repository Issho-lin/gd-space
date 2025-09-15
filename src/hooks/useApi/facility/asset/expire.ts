/*
 * @Author: linqibin
 * @Date: 2023-06-20 15:45:23
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-28 14:12:16
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { AssetExpire } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useAssetExpireApi() {
  const [assetExpireConfigList, setAssetExpireConfigList] = useState<
    AssetExpire.ResAssetExpireConfig[]
  >([])
  /** 查询资产到期配置列表 */
  const fetchAssetExpireConfigList = useCallback(async (params?: { projectId: number }) => {
    try {
      const res = await AssetExpire.getAssetExpireConfigListApi(params)
      const { code, data } = res
      if (code === 200) {
        setAssetExpireConfigList(data || [])
      }
    } catch (error) {}
  }, [])

  /** 资产到期预警设置保存 */
  const addAssetExpireConfig = useRequest(
    async (params: AssetExpire.ReqAddAssetExpireConfig, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetExpire.saveAssetExpireConfigApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 资产到期预警设置修改 */
  const updateAssetExpireConfig = useRequest(
    async (params: AssetExpire.ReqUpdateAssetExpireConfig, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetExpire.updateAssetExpireConfigApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  /** 删除资产到期预警配置 */
  const deleteAssetExpireConfig = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetExpire.deleteAssetExpireConfigApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  const [assetExpirePage, setAssetExpirePage] = useState<AssetExpire.ResAssetExpirePage[]>([])
  const [total, setTotal] = useState(0)
  /** 设备资产到期分页查询 */
  const { run: getAssetExpirePage, loading } = useRequest(async (params: AssetExpire.ReqAssetExpirePage) => {
    try {
      const res = await AssetExpire.getAssetExpirePageApi(params)
      const { code, data } = res
      if (code === 200) {
        setAssetExpirePage(data.data ?? [])
        setTotal(data.total ?? 0)
      }
    } catch (error) {}
  }, { manual: true })

  const [assetExpireConfigDetail, setAssetExpireConfigDetail] =
    useState<AssetExpire.ResAssetExpireConfigDetail>()
  /** 资产到期预警设置详情 */
  const getAssetExpireConfigDetail = useCallback(async (params: { id: number }) => {
    try {
      const res = await AssetExpire.getAssetExpireConfigDetailApi(params)
      const { code, data } = res
      if (code === 200) {
        setAssetExpireConfigDetail(data)
      }
    } catch (error) {}
  }, [])

  return {
    assetExpireConfigList,
    fetchAssetExpireConfigList,
    addAssetExpireConfig,
    updateAssetExpireConfig,
    assetExpirePage,
    total,
    loading,
    getAssetExpirePage,
    setAssetExpirePage,
    getAssetExpireConfigDetail,
    assetExpireConfigDetail,
    deleteAssetExpireConfig,
  }
}
