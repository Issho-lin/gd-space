/*
 * @Author: linqibin
 * @Date: 2023-02-09 15:10:36
 * @LastEditors: linqibin
 * @LastEditTime: 2023-11-07 11:01:16
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { Gateway } from '@/api/open'
import { useRequest } from 'ahooks'

export function useGatewayApi() {
  const [total, setTotal] = useState(0)
  const [gatewayList, setGatewayList] = useState<Gateway.GatewayListType[]>([])
  /** 查询 */
  const { run: fetchGatewayList, loading } = useRequest(async (params: Gateway.FetchGatewayListParams) => {
    try {
      const res = await Gateway.fetchGatewayListApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setGatewayList(data.data)
      }
    } catch (error) {}
  }, { manual: true })
  /** 新增编辑 */
  const { run: dispatchAddOrEditGateway, loading: confirmLoading } = useRequest(
    async (params: Gateway.EditGatewayParams, onSuccess?: VoidFunction) => {
      try {
        let dispatch = Gateway.addGatewayApi
        if (params.id) {
          dispatch = Gateway.editGatewayApi
        }
        const res = await dispatch(params)
        if (res.code) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 删除 */
  const dispatchDelGateway = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await Gateway.deleteGatwayApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  return {
    total,
    gatewayList,
    fetchGatewayList,
    dispatchAddOrEditGateway,
    dispatchDelGateway,
    loading,
    confirmLoading
  }
}

export function useGatewayDeviceApi() {
  const [total, setTotal] = useState(0)
  const [gatewayDevicePages, setGatewayDevicePages] = useState<Gateway.ResGatewayDevicePage[]>([])
  const { run: getGatewayDevicePages, loading } = useRequest(async (params: Gateway.ReqGatewayDevicePage) => {
    try {
      const res = await Gateway.getGatewayDevicePagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setGatewayDevicePages(data.data)
        setTotal(data.total)
      }
    } catch (error) {}
  }, { manual: true })

  const { run: addGatewayDevice, loading: addLoading } = useRequest(
    async (params: Gateway.ReqAddGatewayDevice, onSuccess?: VoidFunction) => {
      try {
        const res = await Gateway.addGatewayDeviceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const { run: editGatewayDevice, loading: editLoading } = useRequest(
    async (params: Gateway.ReqEditGatewayDevice, onSuccess?: VoidFunction) => {
      try {
        const res = await Gateway.editGatewayDeviceApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const deleteGatwayDevice = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await Gateway.deleteGatwayDeviceApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  return {
    total,
    gatewayDevicePages,
    getGatewayDevicePages,
    addGatewayDevice,
    editGatewayDevice,
    deleteGatwayDevice,
    loading,
    addLoading, 
    editLoading
  }
}

export function useGatewayDeviceList() {
  const [gatewayDeviceList, setGatewayDeviceList] = useState<
    OptionsType<Gateway.ResGateWayDeviceList>[]
  >([])
  const getGateWayDeviceList = useCallback(async (params: Gateway.ReqGateWayDeviceList) => {
    try {
      const res = await Gateway.getGateWayDeviceListApi(params)
      const { code, data } = res
      if (code === 200) {
        setGatewayDeviceList(
          data.map((item) => ({
            label: item.deviceName,
            value: item.did,
            code: item.productKey,
            extra: item,
          })),
        )
      }
    } catch (error) {}
  }, [])

  return {
    gatewayDeviceList,
    getGateWayDeviceList,
    setGatewayDeviceList,
  }
}
