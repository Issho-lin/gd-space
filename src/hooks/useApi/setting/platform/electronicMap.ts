/*
 * @Author: linqibin
 * @Date: 2024-01-05 14:20:57
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-21 14:01:45
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { ElectronicMap } from '@/api/setting'
import { useRequest } from 'ahooks'
import { useCallback, useEffect, useState } from 'react'

export function useElectronicMapApi() {
  const [emap, setEmap] = useState<ElectronicMap.ResElectronicMap>()

  const getElectronicMap = useCallback(async (params: ElectronicMap.ReqElectronicMap) => {
    try {
      setEmap(undefined)
      const res = await ElectronicMap.getElectronicMapApi(params)
      const { code, data } = res
      if (code === 200) {
        setEmap(data)
      }
    } catch (error) {}
  }, [])

  const addElectronicMap = useRequest(
    async (params: ElectronicMap.ReqAddEMap, onSuccess?: VoidFunction) => {
      try {
        const res = await ElectronicMap.addElectronicMapApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const updateElectronicMap = useRequest(
    async (params: ElectronicMap.ReqUpdateEmap, onSuccess?: VoidFunction) => {
      try {
        const res = await ElectronicMap.updateElectronicMapApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  return {
    emap,
    setEmap,
    getElectronicMap,
    addElectronicMap,
    updateElectronicMap,
  }
}

export type FloorTreeType = {
  title: string
  key: string
  dataId?: string
  dataType?: string
  projectId?: number
  parentId?: string
  areaCode?: string
  children: FloorTreeType[] | null
}

function reconcileFloor(
  data: ElectronicMap.ResAreaBuildFloorTree[],
  hasFloor = true,
  isLeaf = true,
  level = 1,
  areaCode?: string,
): FloorTreeType[] {
  if (!data) {
    return []
  }
  return data.map((item) => ({
    title: item.dataName,
    key: `${item.dataType}-${item.dataId}`,
    label: item.dataName,
    value: `${item.dataType}-${item.dataId}`,
    dataId: item.dataId,
    dataType: item.dataType,
    projectId: item.projectId,
    className: `level-${level}`,
    parentId: item.parentId,
    areaCode: level === 1 ? item.dataId : areaCode,
    buildingId: level === 2 ? item.dataId : level === 3 ? item.parentId : undefined,
    floorId: level === 3 ? item.dataId : undefined,
    isLeaf: isLeaf ? !item.child?.length : false,
    children:
      !hasFloor && item.dataType === 'build'
        ? null
        : reconcileFloor(
            item.child,
            hasFloor,
            isLeaf,
            level + 1,
            item.dataType === 'area' ? item.dataId : areaCode,
          ),
    // disabled: item.dataType !== 'floor' && !item.child?.length,
  }))
}

function reconcileFirstFloor(data: FloorTreeType[]) {
  let item: FloorTreeType | null = null
  function loop(res: FloorTreeType[]) {
    if (item) {
      return
    }
    for (const o of res) {
      if (!o) {
        return
      }
      if (o.dataType === 'floor') {
        item = o
        break
      }
      if (Array.isArray(o.children) && o.children.length > 0) {
        loop(o.children)
      }
    }
  }
  loop(data)
  return item
}

export function useAreaBuildFloorTree() {
  const [floorTree, setFloorTree] = useState<FloorTreeType[]>([])
  const [defaultFloor, setDefaultFloor] = useState<FloorTreeType | null>(null)
  const [defaultArea, setDefaultArea] = useState<FloorTreeType | null>(null)

  const getAreaBuildFloorTree = useCallback(
    async (params: { projectId: number; hasFloor?: boolean; isLeaf?: boolean }) => {
      try {
        const res = await ElectronicMap.getAreaBuildFloorTreeApi(params)
        const { code, data } = res
        if (code === 200) {
          const tree = reconcileFloor(data, params.hasFloor, params.isLeaf)
          setFloorTree(tree)
          setDefaultArea(tree?.[0])
          setDefaultFloor(reconcileFirstFloor(tree))
          return tree
        }
      } catch (error) {}
    },
    [],
  )

  return {
    floorTree,
    defaultArea,
    defaultFloor,
    getAreaBuildFloorTree,
  }
}

export type DeviceTreeType = {
  title: React.ReactNode
  key: string
  dataType: string
  className: string
  categoryId?: string
  subCategoryId?: string
  deviceTypeCode?: string
  binded?: boolean
  children: DeviceTreeType[]
}

const DATA_TYPE = ['category', 'subCategory', 'deviceType', 'device']

function reconcileDevice(
  data: any[],
  level = 1,
  categoryId?: string,
  subCategoryId?: string,
): DeviceTreeType[] {
  if (!data) {
    return []
  }
  return data.map((item) => ({
    title: item.name ?? item.deviceName,
    key: item.code ?? item.deviceId,
    dataType: DATA_TYPE[level - 1],
    className: `level-${level}`,
    categoryId,
    subCategoryId,
    deviceTypeCode: item.typeCode,
    binded: !!item.point,
    children: reconcileDevice(
      item.deviceList ?? item.child,
      level + 1,
      level === 1 ? item.code : categoryId,
      level === 2 ? item.code : subCategoryId,
    ),
  }))
}

function getAllDevice(data: DeviceTreeType[], list: any[] = []) {
  data.forEach((item) => {
    if (item.dataType === 'device') {
      list.push(item)
    }
    if (item.children?.length) {
      getAllDevice(item.children, list)
    }
  })
  return [...list]
}

export function useEmapDeviceApi() {
  const [deviceTree, setDeviceTree] = useState<DeviceTreeType[]>([])
  const [categoryMap, setCategoryMap] = useState<Map<string, { total: number; binded: number }>>(
    new Map(),
  )
  const [subCategoryMap, setSubCategoryMap] = useState<
    Map<string, { total: number; binded: number }>
  >(new Map())
  const [deviceTypeMap, setDeviceTypeMap] = useState<
    Map<string, { total: number; binded: number }>
  >(new Map())
  const [bindedSet, setBindedSet] = useState<Set<string>>(new Set())

  const getEmapDeviceTree = useCallback(async (params: ElectronicMap.ReqEmapDeviceTree) => {
    try {
      setBindedSet(new Set())
      setCategoryMap(new Map())
      setSubCategoryMap(new Map())
      setDeviceTypeMap(new Map())
      const res = await ElectronicMap.getEmapDeviceTreeApi(params)
      const { code, data } = res
      if (code === 200) {
        const treeData = reconcileDevice(data)
        setDeviceTree(treeData)
        const deviceList = getAllDevice(treeData)

        console.log(deviceList)

        deviceList.forEach((device) => {
          if (device.binded) {
            setBindedSet((pre) => {
              pre.add(device.key)
              return new Set(pre)
            })
          }
          setCategoryMap((pre) => {
            const categoryCount = pre.get(device.categoryId)
            pre.set(device.categoryId, {
              total: (categoryCount?.total ?? 0) + 1,
              binded: (categoryCount?.binded ?? 0) + (device.binded ? 1 : 0),
            })
            return new Map(pre)
          })
          setSubCategoryMap((pre) => {
            const subCategoryCount = pre.get(device.subCategoryId)
            pre.set(device.subCategoryId, {
              total: (subCategoryCount?.total ?? 0) + 1,
              binded: (subCategoryCount?.binded ?? 0) + (device.binded ? 1 : 0),
            })
            return new Map(pre)
          })
          setDeviceTypeMap((pre) => {
            const deviceTypeCount = pre.get(device.deviceTypeCode)
            pre.set(device.deviceTypeCode, {
              total: (deviceTypeCount?.total ?? 0) + 1,
              binded: (deviceTypeCount?.binded ?? 0) + (device.binded ? 1 : 0),
            })
            return new Map(pre)
          })
        })
      }
    } catch (error) {
      console.log(error)
    }
  }, [])

  useEffect(() => {
    console.log(categoryMap)
  }, [categoryMap])

  return {
    deviceTree,
    getEmapDeviceTree,
    categoryMap,
    setCategoryMap,
    subCategoryMap,
    setSubCategoryMap,
    deviceTypeMap,
    setDeviceTypeMap,
    bindedSet,
    setBindedSet,
  }
}

export function useEmapPointsApi() {
  const { runAsync: emapPointRegistration, loading: confirmLoading } = useRequest(
    async (params: ElectronicMap.ReqEmapPointRegistration, onSuccess?: VoidFunction) => {
      try {
        const res = await ElectronicMap.emapPointRegistrationApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const [emapPoints, setEmapPoints] = useState<any[]>([])
  const getEmapPointList = useCallback(async (params: { eMapId: number }) => {
    try {
      const res = await ElectronicMap.getEmapPointListApi(params)
      const { code, data } = res
      if (code === 200) {
        setEmapPoints(
          data.map((item) => ({
            ...JSON.parse(item.point),
            isAlarm: item.runStatus === 2,
            isOnline: item.deviceStatus === 1,
            strDeviceId: item.strDeviceId,
          })),
        )
      }
    } catch (error) {
      console.log(error)
    }
  }, [])

  return {
    emapPointRegistration,
    emapPoints,
    getEmapPointList,
    confirmLoading,
  }
}

export function usePointDataApi() {
  const [pointData, setPointData] = useState<ElectronicMap.ResPointDetail | null>(null)
  const getPointDetail = useCallback(async (params: ElectronicMap.ReqPointDetail) => {
    try {
      const res = await ElectronicMap.getPointDetailApi(params)
      const { code, data } = res
      if (code === 200) {
        setPointData(data)
        return data
      } else {
        setPointData(null)
      }
    } catch (error) {}
  }, [])

  return {
    pointData,
    getPointDetail,
  }
}

export function useDeviceRelationApi() {
  const { run: getDeviceRelationByDeviceId, data: relationDeviceList } = useRequest(
    async (params: ElectronicMap.ReqDeviceRelation) => {
      const res = await ElectronicMap.getDeviceRelationByDeviceIdApi(params)
      const { code, data } = res
      if (code === 200) {
        return data.data
      }
    },
    { manual: true },
  )

  return {
    getDeviceRelationByDeviceId,
    relationDeviceList,
  }
}

const statis = [
  { label: '设备总数', value: '--' },
  { label: '在线数', value: '--' },
  { label: '离线数', value: '--' },
  { label: '告警数', value: '--' },
]

export function useMapDevStatApi(id?: number) {
  const { run: getMapDevStat, data = statis } = useRequest(
    async (params: { eMapId?: number }) => {
      if (!params.eMapId) {
        return statis
      }
      const res = await ElectronicMap.getMapDevStatApi({ eMapId: params.eMapId })
      if (res.code === 200 && res.data) {
        return [
          { label: '设备总数', value: res.data.total.toLocaleString() },
          { label: '在线数', value: res.data.onLine.toLocaleString() },
          { label: '离线数', value: res.data.offLine.toLocaleString() },
          { label: '告警数', value: res.data.alarmCount.toLocaleString() },
        ]
      }
      return statis
    },
    { manual: true },
  )

  useEffect(() => {
    getMapDevStat({ eMapId: id })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  return { data, getMapDevStat }
}

export type OrgTreeType = {
  parentId: string
  dataId: string
  dataName: string
  dataPoint: string
  dataType: string
  /** true 已注册，false 未注册 */
  register: boolean
  registerNum: number
  totalNum: number
  className: string
  children: OrgTreeType[]
  level: number
}

function reconcileOrg(data: any[], level = 1): OrgTreeType[] {
  if (!data) {
    return []
  }
  return data.map((item) => ({
    ...item,
    registerNum: item.registerNum ?? item.registerChild,
    totalNum: item.totalNum ?? item.totalChildren,
    className: `level-${level}`,
    level,
    children: reconcileOrg(item.children as any, level + 1),
  }))
}

function getAllOrgChildren(data: OrgTreeType[], list: OrgTreeType[] = []) {
  data.forEach((item) => {
    if (item.level > 1) {
      list.push(item)
    }
    if (item.children?.length) {
      getAllOrgChildren(item.children, list)
    }
  })
  return [...list]
}

export function useOrgSpaceTreeApi() {
  const [bindedSet, setBindedSet] = useState<Set<string>>(new Set())
  const [allOrgProj, setAllOrgProj] = useState<OrgTreeType[]>([])
  const { run: getOrgSpaceTree, data: orgSpaceTree } = useRequest(
    async (params: ElectronicMap.ReqOrgSpaceTree) => {
      setBindedSet(new Set())
      const res = await ElectronicMap.getOrgSpaceTreeApi(params)
      const { code, data } = res
      if (code === 200 && data) {
        const treeData = reconcileOrg(data)
        const orgChildren = getAllOrgChildren(treeData)
        orgChildren.forEach((item) => {
          if (item.register) {
            setBindedSet((pre) => {
              pre.add(item.dataId)
              return new Set(pre)
            })
          }
        })
        setAllOrgProj(orgChildren)
        return reconcileOrg(data)
      }
      return []
    },
    { manual: true },
  )

  return {
    getOrgSpaceTree,
    orgSpaceTree,
    bindedSet,
    setBindedSet,
    allOrgProj,
  }
}

export function useSpaceSignApi() {
  const { runAsync: registerOrgProjSpace, loading: confirmLoading } = useRequest(
    async (params: ElectronicMap.ReqRegisterSpace, onSuccess?: VoidFunction) => {
      const res = await ElectronicMap.registerOrgProjSpaceApi(params)
      if (res.code === 200) {
        onSuccess?.()
        return res.code
      }
    },
    { manual: true },
  )

  const { run: getRegisterSpcePoints, data: spacePoints = [] } = useRequest(
    async (params: ElectronicMap.ReqSpacePoints) => {
      const res = await ElectronicMap.getRegisterSpcePointsApi(params)
      if (res.code === 200 && res.data) {
        return res.data.map((item) => ({
          ...item,
          ...JSON.parse(item.dataPoint),
        }))
      }
    },
    { manual: true },
  )

  return {
    registerOrgProjSpace,
    confirmLoading,
    getRegisterSpcePoints,
    spacePoints,
  }
}

function generateOrgTree(data: ElectronicMap.ResMapOrgRes[], path: string[] = [], level = 1) {
  if (!data) {
    return []
  }
  return data.map((item) => {
    const key = `${item.orgType === '1' ? 'org' : 'project'}_${item.orgId}`
    return {
      ...item,
      key,
      title: item.projNum ? `${item.orgName} (${item.projNum})` : item.orgName,
      path,
      children: generateOrgTree(item.children, [...path, key], level + 1),
      className: `level-${level}`,
    }
  })
}

export function useUserOrgProj() {
  const { run: getUserOrgProj, data: orgProjTree } = useRequest(
    async () => {
      const res = await ElectronicMap.getUserOrgProjApi()
      if (res.code === 200) {
        return generateOrgTree(res.data as any)
      }
    },
    { manual: true },
  )

  return {
    getUserOrgProj,
    orgProjTree,
  }
}

export function useMapOrgRes() {
  const { run: getMapOrgRes, data: mapOrgRes } = useRequest(
    async () => {
      const res = await ElectronicMap.getMapOrgResApi()
      if (res.code === 200) {
        return generateOrgTree(res.data)
      }
    },
    { manual: true },
  )

  return {
    getMapOrgRes,
    mapOrgRes,
  }
}

export function useWarningInfo() {
  const {
    run: getLastWarningInfoByDevice,
    data: {
      relationDvList: relationDeviceList = [],
      ...alarmInfo
    } = {} as ElectronicMap.ResLastWarningInfoByDevice,
  } = useRequest(
    async (params: ElectronicMap.ReqLastWarningInfoByDevice) => {
      const res = await ElectronicMap.getLastWarningInfoByDeviceApi(params)
      if (res.code === 200) {
        return res.data
      }
    },
    { manual: true },
  )
  return {
    getLastWarningInfoByDevice,
    relationDeviceList,
    alarmInfo,
  }
}
