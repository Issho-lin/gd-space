import { LightingSystem } from '@/api/lighting'
import type { CategoryKey } from '@/api/lighting/device'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export type AreaTreeType = {
  title: string
  key: number
  level: number
  position: string
  children: AreaTreeType[]
}

function reconcile(data: LightingSystem.ResAreaTree[], level = 1): AreaTreeType[] {
  if (!data) {
    return []
  }
  return data.map((item) => ({
    title: item.areaName,
    key: item.id,
    level: item.level,
    className: `level-${level}`,
    position: item.position,
    children: reconcile(item.children, level + 1),
  }))
}

export function useLightingSystemAreaApi() {
  const [areaTree, setAreaTree] = useState<AreaTreeType[]>([])
  // 查询区域树
  const { run: getAreaTree, loading } = useRequest(async () => {
    try {
      const res = await LightingSystem.getAreaTreeApi()
      const { code, data } = res
      if (code === 200) {
        setAreaTree(reconcile(data))
      }
    } catch (error) {}
  }, { manual: true })
  return {
    getAreaTree,
    areaTree,
    loading
  }
}

export function useLightingSystemDeviceApi() {
  const [deviceList, setDeviceList] = useState<OptionsType<`${CategoryKey}`>[]>([])
  // 根据区域查询设备列表
  const fetchDeviceByArea = useCallback(async (params: LightingSystem.ReqByAreaId) => {
    try {
      const res = await LightingSystem.getDeviceListByAreaApi(params)
      const { code, data } = res
      if (code === 200) {
        setDeviceList(
          data.map((item) => ({
            label: item.deviceName,
            value: item.deviceId,
            extra: item.categoryKey,
          })),
        )
      }
    } catch (error) {}
  }, [])

  const [deviceData, setDeviceData] = useState<LightingSystem.ResDeviceMonitorData[]>([])
  //   获取设备监测数据
  const { run: fetchDeviceData, loading } = useRequest(async (params: LightingSystem.ReqByDeviceId) => {
    try {
      const res = await LightingSystem.getDeviceMonitorDataApi(params)
      const { code, data } = res
      if (code === 200) {
        setDeviceData(data)
      }
    } catch (error) {}
  }, { manual: true })

  return {
    fetchDeviceByArea,
    deviceList,
    deviceData,
    setDeviceData,
    fetchDeviceData,
    loading
  }
}

export function useLightingSystemCanvasApi() {
  const [canvasDevice, setCanvasDevice] = useState<LightingSystem.ResCanvasDevice[]>([])
  // 根据区域查询画布设备
  const { run: fetchCanvasDevice, loading } = useRequest(async (params: LightingSystem.ReqByAreaId) => {
    try {
      setCanvasDevice([])
      const res = await LightingSystem.getCanvasDeviceApi(params)
      const { code, data } = res
      if (code === 200) {
        setCanvasDevice(data)
      }
    } catch (error) {}
  }, { manual: true })
  //   添加画布设备
  const addCanvasDevice = useRequest(
    async (params: LightingSystem.ReqAddCanvasDevice, onSuccess?: VoidFunction) => {
      try {
        const res = await LightingSystem.addCanvasDeviceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          return res.data
        }
      } catch (error) {}
    },
    { manual: true }
  )
  // 编辑画布设备
  const editCanvasDevice = useRequest(
    async (params: LightingSystem.ReqEditCanvasDevice, onSuccess?: VoidFunction) => {
      try {
        const res = await LightingSystem.editCanvasDeviceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          return res.data
        }
      } catch (error) {}
    },
    { manual: true }
  )
  // 删除画布设备
  const deleteCanvasDevice = useCallback(
    async (params: { id: string }, onSuccess?: VoidFunction) => {
      try {
        const res = await LightingSystem.deleteCanvasDeviceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  //   保存画布点位信息
  const saveCanvasDevice = useRequest(
    async (params: LightingSystem.ReqCanvasPoint, onSuccess?: VoidFunction) => {
      try {
        const res = await LightingSystem.saveCanvasPointApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  return {
    fetchCanvasDevice,
    canvasDevice,
    loading,
    addCanvasDevice,
    editCanvasDevice,
    deleteCanvasDevice,
    saveCanvasDevice,
  }
}
