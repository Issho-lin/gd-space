/*
 * @Author: linqibin
 * @Date: 2022-04-12 12:08:32
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-07 16:33:51
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { SecurityMonitor } from '@/api/community'
import { useCallback, useState } from 'react'

export const buildTreeData: any = (data: any[]) => {
  return data?.map((item) => {
    const children = item.devices
      ?.map((dev: any) => ({
        space: dev.deviceName,
        ...dev,
      }))
      .concat(item.child || [])
    return {
      title: item.space,
      value: item.space,
      key: item.devId || item.projectId,
      projectId: item.projectId,
      children: buildTreeData(children) || null,
      isLeaf: !!item.devId,
      devId: item.devId,
      deviceName: item.deviceName,
      longitude: item.longitude,
      latitude: item.latitude,
    }
  })
}

export function useMonitorRealTimeApi() {
  const [deviceList, setDeviceList] = useState<SecurityMonitor.MapEquipmentTreeType[]>([])
  // const [deviceTree, setDeviceTree] = useState<any[]>([])
  const fetchMapEquipment = useCallback(async (params: SecurityMonitor.FetchMapEquipmentParams) => {
    try {
      const res = await SecurityMonitor.fetchMapEquipmentApi(params)
      const { code, data } = res
      if (code === 200) {
        setDeviceList(data)
        // console.log(data)
        // console.log(data)
        // const tree = buildTreeData(data)
        // setDeviceTree([
        //   {
        //     title: '全部',
        //     key: 0,
        //     value: 0,
        //     children: tree,
        //   },
        // ])
        // console.log(tree)
        return data
      }
    } catch (err) {
      console.log(err)
    }
  }, [])
  const fetchMapEvent = useCallback(async () => {
    try {
      const res = await SecurityMonitor.fetchMapEventApi()
      const { code, data } = res
      if (code === 200) {
        console.log(data)
        return data
      }
    } catch (err) {}
  }, [])
  return {
    fetchMapEquipment,
    deviceList,
    fetchMapEvent,
    // deviceTree,
  }
}

export function useMonitorScreenApi() {
  const [focusDevice, setFocusDevice] = useState<SecurityMonitor.DeviceType[]>([])
  const [groupDevice, setGroupDevice] = useState<SecurityMonitor.GroupDeviceType[]>([])
  const [projectDevice, setProjectDevice] = useState<SecurityMonitor.DeviceType[]>([])
  const [devDetail, setDevDetail] = useState<SecurityMonitor.DevDetailType>()

  const fetchSplitUserDevice = useCallback(
    async (params: SecurityMonitor.FetchUserDeviceParams) => {
      try {
        const res = await SecurityMonitor.fetchSplitUserDeviceApi(params)
        const { code, data } = res
        if (code === 200) {
          setFocusDevice(data.focusDevice)
          setGroupDevice(data.groupDevice)
          setProjectDevice(data.projectDevice)
        }
      } catch (err) {}
    },
    [],
  )

  const dispatchAddDeviceFocus = useCallback(
    async (params: SecurityMonitor.DeviceFocusParams, onSuccess?: () => void) => {
      try {
        const res = await SecurityMonitor.addDeviceFocusApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  const dispatchCancelDeviceFocus = useCallback(
    async (params: SecurityMonitor.DeviceFocusParams, onSuccess?: () => void) => {
      try {
        const res = await SecurityMonitor.cancelDeviceFocusApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  const fetchVideoDevDetail = useCallback(async (params: SecurityMonitor.FetchDevDetailParams) => {
    try {
      const res = await SecurityMonitor.fetchVideoDevDetailApi(params)
      const { code, data } = res
      if (code) {
        console.log(data)
        setDevDetail(data)
      }
    } catch (err) {}
  }, [])

  return {
    fetchSplitUserDevice,
    focusDevice,
    groupDevice,
    projectDevice,
    dispatchAddDeviceFocus,
    dispatchCancelDeviceFocus,
    fetchVideoDevDetail,
    devDetail,
  }
}

export function useMonitorEventApi() {
  const dispatchAddVideoSecurityEvent = useCallback(
    async (params: SecurityMonitor.AddVideoEventParams, onSuccess?: () => void) => {
      try {
        const res = await SecurityMonitor.addVideoSecurityEventApi(params)
        const { code } = res
        if (code === 200) {
          console.log('---')
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    dispatchAddVideoSecurityEvent,
  }
}

export function useMonitorDeviceApi() {
  const [deviceList, setDeviceList] = useState<SecurityMonitor.VideoEquipmentType[]>([])
  const fetchVideoEquipment = useCallback(async (params: { projectId?: number }) => {
    try {
      const res = await SecurityMonitor.fetchVideoEquipmentApi(params)
      const { code, data } = res
      if (code === 200) {
        setDeviceList(data)
        // console.log(data, '----')
        return data
      }
    } catch (err) {}
  }, [])
  return {
    fetchVideoEquipment,
    deviceList,
  }
}
