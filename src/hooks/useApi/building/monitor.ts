/*
 * @Author: linqibin
 * @Date: 2023-03-03 17:08:04
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-06 14:29:40
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useMemo, useState } from 'react'
import { Monitor } from '@/api/building'
import { message } from 'antd'
import { useRequest } from 'ahooks'

export function useSystemGroupApi() {
  const [systemTree, setSystemTree] = useState<Monitor.SystemTreeType[]>([])
  /** 系统监测树 */
  const { run: fetchSystemTree, loading: treeLoading } = useRequest(async (params: { groupId: number }) => {
    try {
      const res = await Monitor.fetchSystemTreeApi(params)
      const { code, data } = res
      if (code === 200) {
        setSystemTree(data)
      }
    } catch (error) {}
  }, { manual: true })

  const [systemGroup, setSystemGroup] = useState<Monitor.SystemGroupType[]>([])
  /** 系统监测分组查询 */
  const { run: fetchSystemGroup, loading: groupLoading } = useRequest(async (params: Monitor.SystemGroupParams) => {
    try {
      const res = await Monitor.fetchSystemGroupApi(params)
      const { code, data } = res
      if (code === 200) {
        setSystemGroup(data ?? [])
      }
    } catch (error) {}
  }, { manual: true })

  /** 系统监测分组添加 */
  const dispatchAddSysGroup = useRequest(
    async (params: Monitor.AddSystemGroupParams, onSuccess?: VoidFunction) => {
      try {
        const res = await Monitor.addSystemGroupApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  /** 系统监测分组编辑 */
  const dispatchEditSysGroup = useRequest(
    async (params: Monitor.EditSystemGroupParams, onSuccess?: VoidFunction) => {
      try {
        const res = await Monitor.editSystemGroupApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  /** 系统监测分组删除 */
  const dispatchDelSysGroup = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await Monitor.deleteSystemGroupApi(params)
        if (res.code === 200) {
          onSuccess?.()
          message.success(res.message)
        }
      } catch (error) {}
    },
    [],
  )

  return {
    systemTree,
    fetchSystemTree,
    treeLoading,
    setSystemGroup,
    systemGroup,
    fetchSystemGroup,
    groupLoading,
    dispatchAddSysGroup,
    dispatchEditSysGroup,
    dispatchDelSysGroup,
  }
}

export function useSystemDeviceTreeApi() {
  const [sysDevTree, setSysDevTree] = useState<Monitor.SystemTreeType[]>([])

  /** 系统监测树 */
  const { run: fetchSystemTree, loading } = useRequest(async (params: { groupId: number }) => {
    try {
      setSysDevTree([])
      const res = await Monitor.fetchSystemTreeApi(params)
      const { code, data } = res
      if (code === 200) {
        setSysDevTree(data)
      }
    } catch (error) {}
  }, { manual: true })

  /** 系统监控设备添加 */
  const dispatchAddSysDevice = useRequest(
    async (params: Monitor.AddSystemDeviceParams, onSuccess?: VoidFunction) => {
      try {
        const res = await Monitor.addSystemDeviceApi(params)
        if (res.code === 200) {
          onSuccess?.()
          return res.data
        }
      } catch (error) {}
    },
    { manual: true }
  )

  /** 系统监控设备编辑 */
  const dispatchEditSysDevice = useRequest(
    async (params: Monitor.EditSystemDeviceParams, onSuccess?: VoidFunction) => {
      try {
        const res = await Monitor.editSystemDeviceApi(params)
        if (res.code === 200) {
          onSuccess?.()
          return res.data
        }
      } catch (error) {}
    },
    { manual: true }
  )

  /** 系统监控设备删除 */
  const dispatchDelSysDevice = useCallback(
    async (params: { id: string }, onSuccess?: VoidFunction) => {
      try {
        const res = await Monitor.deleteSystemDeviceApi(params)
        if (res.code === 200) {
          message.success(res.message)
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  return {
    dispatchAddSysDevice,
    dispatchEditSysDevice,
    dispatchDelSysDevice,
    sysDevTree,
    fetchSystemTree,
    loading
  }
}

export function useSystemDeviceApi() {
  const [systemDevice, setSystemDevice] = useState<Monitor.SystemDeviceType[]>([])
  const sysDevOpt = useMemo(() => {
    return systemDevice.map((item) => ({
      value: item.id,
      label: item.deviceName,
      code: item.deviceCode,
      imgurl: item.showProductImage,
    }))
  }, [systemDevice])
  /** 系统监测查询设备列表 */
  const { run: fetchSystemDeviceList, loading } = useRequest(async (params: Monitor.SystemDeviceParams) => {
    try {
      const res = await Monitor.fetchSystemDeviceListApi(params)
      const { code, data } = res
      if (code === 200) {
        setSystemDevice(data)
      }
    } catch (error) {}
  }, { manual: true })

  const [sysDeviceProp, setSysDeviceProp] = useState<Monitor.SystemDevicePropType[]>([])
  /** 系统监测查询设备属性 */
  const { run: fetchSystemDeviceProp, loading: devPropLoading } = useRequest(async (params: Monitor.SystemDevicePropParams) => {
    try {
      const res = await Monitor.fetchSystemDevicePropApi(params)
      const { code, data } = res
      if (code === 200) {
        setSysDeviceProp(data)
      }
    } catch (error) {}
  }, { manual: true })
  return {
    sysDevOpt,
    systemDevice,
    loading,
    fetchSystemDeviceList,
    sysDeviceProp,
    setSysDeviceProp,
    fetchSystemDeviceProp,
    devPropLoading
  }
}

export function useSystemCanvasApi() {
  const { runAsync: dispatchSaveDot, loading } = useRequest(
    async (params: { id: number; position: string }, onSuccess?: VoidFunction) => {
      try {
        const res = await Monitor.saveCanvasDotApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  return {
    dispatchSaveDot,
    loading
  }
}
