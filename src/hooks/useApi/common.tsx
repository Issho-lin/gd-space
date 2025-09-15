/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2025-05-06 16:02:39
 * @Description: 公共api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState, useEffect } from 'react'
import { Common, Setting, Integration, Facility } from '@/api'
import Cache from '@/utils/cache'
import { buildOrgTree, buildMenuTree } from '@/utils/format'
import { downloadExcel } from '@/utils/file'
import { Icon } from '@/components'
import { message } from 'antd'
import { useAuth } from '@/hooks'
import type { ResOrgType } from '@/api/common'
import { useRequest } from 'ahooks'

const { House, Resident, Staff, Floor } = Setting

const reconcile = (res: Common.ResMenuType[], menuMap: any) => {
  for (const item of res) {
    if (item.resUrl) {
      if (item.grandId) {
        menuMap[item.resUrl] = {
          resId: item.resId,
          grandId: item.grandId,
        }
      } else {
        menuMap[item.resUrl] = item.resId
      }
    }
    if (Array.isArray(item.children) && item.children.length > 0) {
      reconcile(item.children, menuMap)
    }
  }
  return menuMap
}

const reconcileOrg = (tree: any, id?: number): any => {
  let cur = null
  function loop(data: any) {
    for (const item of data) {
      if (item.orgId === id) {
        cur = item
        break
      }
      if (Array.isArray(item.children) && item.children.length > 0) {
        loop(item.children)
      }
    }
  }
  loop(tree)
  return cur
}

// 用户资源（菜单，机构）
export function useFetchUserResOrgApi() {
  const [menu, setMenu] = useState<Common.ResMenuType[]>([])
  const [sysMenu, setSysMenu] = useState<Common.ResMenuType>()
  const [curOrg, setCurOrg] = useState<Common.DefOrgType>({})
  const [orgTree, setOrgTree] = useState<any>([])
  const [orgLogo, setOrgLogo] = useState<Common.LogoInfoType>()
  const [moduleMap, setModuleMap] = useState<any>()
  const formatTreeData: any = useCallback((data: Common.ResOrgType[], grandId?: number) => {
    return data?.map((item) => {
      const _grandId = grandId ?? item.orgId
      return {
        title: item.orgName,
        key: item.orgId,
        orgName: item.orgName,
        orgId: item.orgId,
        orgType: item.orgType,
        grandId: _grandId,
        children: formatTreeData(item.children, _grandId),
        isLeaf: !item.children?.length,
        icon: item.orgType === '1' ? <Icon name="org2" /> : <Icon name="project2" />,
      }
    })
  }, [])
  const fetchUserResOrg = useCallback(async () => {
    try {
      const res = await Common.fetchUserResOrgApi()
      const { code, data } = res
      if (code === 200) {
        const { defOrg, resMenu, resOrg, logoInfo } = data
        console.log(resMenu)
        const _menu = resMenu
          .filter((item) => {
            if (item.resCode === 'system.settings') {
              setSysMenu(item)
            }
            return item.resCode !== 'system.settings' && item.resCode !== 'home'
          })
          .map((item) => {
            if (item.children?.length === 1) {
              return item.children[0]
            }
            return item
          })
        const homeMenu: Common.ResMenuType[] = [
          {
            resId: 'home',
            resName: '首页',
            resType: '',
            resUrl: '/home',
            sort: 1,
            parentId: 1,
            resCode: 'home',
            parentName: 'string',
          },
        ]
        const _map = reconcile(homeMenu.concat(resMenu), {})
        const map = {
          ..._map,
          '/integration': _map['/community'],
          '/building': _map['/community'],
        }
        Cache.set('moduleMap', map)
        setModuleMap(map)
        setMenu(homeMenu.concat(_menu))
        setOrgLogo(logoInfo)
        const tree = formatTreeData(resOrg)
        setOrgTree(tree)
        const cur = reconcileOrg(tree, defOrg.orgId)
        setCurOrg(cur)
      }
    } catch (err) {}
  }, [formatTreeData])
  return {
    menu,
    sysMenu,
    curOrg,
    orgTree,
    orgLogo,
    moduleMap,
    fetchUserResOrg,
  }
}
// 侧边菜单
export function useFetchSubResMenuApi() {
  // const [moduleId, setModuleId] = useState(() => {
  //   return Cache.get('module')?.id
  // })
  const [subMenu, setSubMenu] = useState<Common.ResMenuType[]>([])
  const fetchSubResMenu = useCallback(async (params: { parentId: number }) => {
    try {
      const res = await Common.fetchSubResMenuApi({
        parentId: params.parentId + '',
      })
      const { code, data } = res
      if (code === 200) {
        const menu = buildMenuTree(data)
        setSubMenu(menu)
        Cache.set('subMenu', menu)
        Cache.set('subMenuMap', reconcile(menu, {}))
        return menu
      }
    } catch (err) {}
  }, [])
  useEffect(() => {
    const subMenuCache = Cache.get('subMenu')
    if (subMenuCache) {
      setSubMenu(subMenuCache)
    }
  }, [])
  return {
    // moduleId,
    // setModuleId,
    subMenu,
    setSubMenu,
    fetchSubResMenu,
  }
}
// 切换机构
export function useDispatchChangeOrgApi() {
  const dispatchChangeOrg = useCallback(
    async (params: { orgId: number; orgType: string }, success: () => void) => {
      try {
        const res = await Common.dispatchChangeOrgApi(params)
        const { code } = res
        if (code === 200) {
          success?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    dispatchChangeOrg,
  }
}
// 项目下拉
export function useFetchProjectOptionsApi() {
  const [projectOptions, setProjectOptions] = useState<OptionsType[]>([])
  const [projectList, setProjectList] = useState<any[]>([])
  const fetchProjectOptions = useCallback(async () => {
    try {
      const res = await Common.fetchProjectOptionsApi()
      const { code, data } = res
      if (code === 200) {
        const options = data.map((item) => ({
          value: item.id,
          label: item.name,
          code: item.code,
          extra: item,
        }))
        const list = data.map((item) => ({
          value: item.id,
          label: item.name,
          ...item,
        }))
        setProjectOptions(options)
        setProjectList(list)
        return options
      }
    } catch (err) {}
  }, [])
  return {
    projectOptions,
    setProjectOptions,
    fetchProjectOptions,
    projectList,
    setProjectList,
  }
}
// 楼栋下拉
export function useFetchBuildingOptionsApi() {
  const [buildingOptions, setBuildingOptions] = useState<OptionsType[]>([])
  const fetchBuildingOptions = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await Common.fetchBuildingOptionsApi(params)
      const { code, data } = res
      if (code === 200) {
        const options = data.map((item) => ({
          value: item.id,
          label: item.name,
          code: item.code,
        }))
        setBuildingOptions(options)
        return options
      }
    } catch (err) {}
  }, [])
  return {
    buildingOptions,
    setBuildingOptions,
    fetchBuildingOptions,
  }
}
// 楼层下拉
export function useFetchFloorOptionsApi() {
  const [floorOptions, setFloorOptions] = useState<OptionsType[]>([])
  const fetchFloorOptions = useCallback(async (params: { buildingId: number }) => {
    try {
      const res = await Common.fetchFloorOptionsApi(params)
      const { code, data } = res
      if (code === 200) {
        const options = data.map((item) => ({
          value: item.floorId,
          label: item.floorName,
          code: item.floorCode,
        }))
        setFloorOptions(options)
        return options
      }
    } catch (err) {}
  }, [])
  return {
    floorOptions,
    setFloorOptions,
    fetchFloorOptions,
  }
}
// 房屋下拉
export function useFetchHouseOptionsApi() {
  const [houseOptions, setHouseOptions] = useState<OptionsType[]>([])
  const fetchHouseOptions = useCallback(async (params: { buildingId: number }) => {
    try {
      const res = await Common.fetchHouseOptionsApi(params)
      const { code, data } = res
      if (code === 200) {
        const options = data.map((item) => ({
          value: item.id,
          label: item.name,
          code: item.code,
          extra: item,
          // ...item,
        }))
        setHouseOptions(options)
        return options
      }
    } catch (err) {}
  }, [])
  return {
    houseOptions,
    setHouseOptions,
    fetchHouseOptions,
  }
}

// 机构树带图标
export const buildOrgIconTree: any = (data: ResOrgType[]) => {
  return data?.map((item) => ({
    title: item.orgName,
    value: item.orgId,
    key: item.orgId,
    orgId: item.orgId,
    orgType: item.orgType,
    children: buildOrgIconTree(item.children),
    isLeaf: !item.children?.length,
    icon: item.orgType === '1' ? <Icon name="org2" /> : <Icon name="project2" />,
  }))
}

// 机构树
export function useFetchOrgTreeApi() {
  const [orgTree, setOrgTree] = useState<any[]>([])
  const fetchOrgTree = useCallback(async (haveIcon?: any) => {
    try {
      const res = await Common.fetchOrgTreeApi()
      const { code, data } = res
      if (code === 200) {
        if (haveIcon) {
          setOrgTree(buildOrgIconTree(data))
        } else {
          setOrgTree(buildOrgTree(data))
        }
      }
    } catch (err) {}
  }, [])
  return {
    orgTree,
    fetchOrgTree,
  }
}
// 图片上传
export function useDispatchUploadFileApi() {
  const dispatchUploadFile = useCallback(
    async (
      body: { file: File | Blob; bucketId?: number },
      params?: Record<string, any>,
      url?: string,
    ) => {
      try {
        const res = await Common.dispatchUploadFileApi(body, params, url)
        const { code, data } = res
        if (code === 200) {
          return data
        }
      } catch (err) {}
    },
    [],
  )
  return {
    dispatchUploadFile,
  }
}
// 下载excel模板
export function useDispatchDownloadExcelTemplateApi() {
  const dispatchDownloadExcelTemplate = useCallback(
    async (module: Common.ExportExcelModuleType) => {
      try {
        let dispatch = House.dispatchExportHouseExcelTemplateApi
        switch (module) {
          case 'house':
            break
          case 'resident':
            dispatch = Resident.dispatchExportResidentExcelTemplateApi
            break
          case 'staff':
            dispatch = Staff.dispatchExportStaffExcelTemplateApi
            break
          case 'floor':
            dispatch = Floor.dispatchExportFloorExcelTemplateApi
            break
          case 'carport':
            dispatch = Integration.Carport.downloadCarportTemplateApi
            break
          // case 'scheduling.month':
          //   dispatch = Facility.Scheduling.downloadSchedulingTemplateByMonthApi
          //   break
          // case 'scheduling.week':
          //   dispatch = Facility.Scheduling.downloadSchedulingTemplateByWeekApi
          //   break
          case 'facilityAssetClassify':
            dispatch = Facility.AssetClassify.downloadAssetClassifyTemplateApi
            break
          case 'facilityAssetLedger':
            dispatch = Facility.AssetLedger.downloadAssetLedgerTemplateApi
            break
          case 'facilityStashUnit':
            dispatch = Facility.StashUnit.downloadUnitTemplate
            break
          case 'facilityStashClassify':
            dispatch = Facility.StashClassify.downloadClassifyTemplate
            break
          case 'facilityStashMaterial':
            dispatch = Facility.StashMateriel.downloadMaterialTemplate
            break
          default:
            break
        }
        const res: any = await dispatch()
        if (res) {
          downloadExcel(res)
        }
      } catch (err) {}
    },
    [],
  )
  return {
    dispatchDownloadExcelTemplate,
  }
}
// 导入excel
export function useDispatchImportExcelApi() {
  const dispatchImportExcel = useCallback(
    async (
      params: { data: Common.ImportParams; module: Common.ExportExcelModuleType },
      onSuccess?: () => void,
    ) => {
      try {
        let dispatch = House.dispatchImportHouseExcelApi
        switch (params.module) {
          case 'house':
            break
          case 'resident':
            dispatch = Resident.dispatchImportResidentExcelApi
            break
          case 'staff':
            dispatch = Staff.dispatchImportStaffExcelApi
            break
          case 'floor':
            dispatch = Floor.dispatchImportFloorExcelApi
            break
          case 'carport':
            dispatch = Integration.Carport.importCarportApi
            break
          case 'scheduling.month':
          case 'scheduling.week':
            dispatch = Facility.Scheduling.importSchedulingApi
            break
          case 'facilityAssetClassify':
            dispatch = Facility.AssetClassify.importAssetClassifyApi
            break
          case 'facilityAssetLedger':
            dispatch = Facility.AssetLedger.importAssetLedgerApi
            break
          case 'facilityStashUnit':
            dispatch = Facility.StashUnit.dispatchImportUnitExcelApi
            break
          case 'facilityStashClassify':
            dispatch = Facility.StashClassify.dispatchImportClassifyExcelApi
            break
          case 'facilityStashMaterial':
            dispatch = Facility.StashMateriel.dispatchImportMaterialExcelApi
            break
          case 'facilityQualityConfigQuestion':
            dispatch = Facility.QualityConfig.importQuestionClassifyApi
            break
          case 'facilityQualityConfigMajor':
            dispatch = Facility.QualityConfig.importMajorClassifyApi
            break
          case 'facilityQualityStandardMetrics':
            dispatch = Facility.QualityStandard.importStandardMetricsApi
            break
          default:
            break
        }
        const res = await dispatch(params.data)
        console.log(res)
        if (res.data instanceof Blob) {
          message.warning('导入出错，详情请看错误信息文件')
          downloadExcel(res as any)
        }
        onSuccess?.()
      } catch (err) {}
    },
    [],
  )
  return {
    dispatchImportExcel,
  }
}
// 产品大类下拉
export function useFetchProductCategoryOptionsApi() {
  const [categoryOptions, setCategoryOptions] = useState<OptionsType[]>([])
  const fetchProductCategoryOptions = useCallback(async () => {
    try {
      const res = await Common.fetchProductCategoryOptionsApi()
      const { code, data } = res
      if (code === 200) {
        const options = data.map((item) => ({
          value: item.categoryId,
          label: item.categoryName,
          code: item.categoryId,
        }))
        setCategoryOptions(options)
        return options
      }
    } catch (err) {}
  }, [])
  return {
    categoryOptions,
    setCategoryOptions,
    fetchProductCategoryOptions,
  }
}
// 产品小类下拉
export function useFetchProductSubCategoryOptionsApi() {
  const [subCategoryOptions, setSubCategoryOptions] = useState<OptionsType[]>([])
  const fetchProductSubCategoryOptions = useCallback(
    async (params?: { productCategoryId?: string }) => {
      try {
        const res = await Common.fetchProductSubCategoryOptionsApi(params)
        const { code, data } = res
        if (code === 200) {
          const options = data.map((item) => ({
            value: item.code,
            label: item.name,
            code: item.code,
          }))
          setSubCategoryOptions(options)
          return options
        }
      } catch (err) {}
    },
    [],
  )
  return {
    subCategoryOptions,
    fetchProductSubCategoryOptions,
  }
}
// 产品下拉
export function useFetchProductOptionsApi() {
  const [productOptions, setProductOptions] = useState<OptionsType[]>([])
  const fetchProductOptions = useCallback(async (params?: Common.FetchProductOptionsParams) => {
    try {
      const res = await Common.fetchProductOptionsApi(params)
      const { code, data } = res
      if (code === 200) {
        const options = data.map((item) => ({
          value: item.id,
          label: item.name,
          code: item.code,
          extra: item,
        }))
        setProductOptions(options)
        return options
      }
    } catch (err) {}
  }, [])
  return {
    productOptions,
    fetchProductOptions,
  }
}
// 厂商下拉
export function useFetchSupplierOptionsApi() {
  const [supplierOptions, setSupplierOptions] = useState<OptionsType[]>([])
  const fetchSupplierOptions = useCallback(async (params?: { supplierType: number }) => {
    try {
      const res = await Common.fetchSupplierOptionsApi(params)
      const { code, data } = res
      if (code === 200) {
        const options = data.map((item) => ({
          value: item.id,
          label: item.name,
        }))
        setSupplierOptions(options)
        return options
      }
    } catch (err) {}
  }, [])
  return {
    supplierOptions,
    fetchSupplierOptions,
  }
}
// 门禁厂商下拉
export function useFetchAccessSupplierOptionsApi() {
  const [supplierOptions, setSupplierOptions] = useState<OptionsType[]>([])
  const fetchSupplierOptions = useCallback(
    async (params?: { productCategoryId?: string; subCategoryId: string }) => {
      try {
        const res = await Common.fetchAccessSupplierOptionsApi(params)
        const { code, data } = res
        if (code === 200) {
          const options = data.map((item) => ({
            value: item.id,
            label: item.name,
          }))
          setSupplierOptions(options)
          return options
        }
      } catch (err) {}
    },
    [],
  )
  return {
    supplierOptions,
    fetchSupplierOptions,
  }
}
// 根据厂商id，查产品列表
export function useFetchAccessProductOptionsApi() {
  const [productOptions, setProductOptions] = useState<OptionsType[]>([])
  const fetchProductOptions = useCallback(async (params?: { supplierId?: number }) => {
    try {
      const res = await Common.fetchAccessProductOptionsApi(params)
      const { code, data } = res
      if (code === 200) {
        const options = data.map((item) => ({
          value: item.id,
          label: item.name,
        }))
        setProductOptions(options)
        return options
      }
    } catch (err) {}
  }, [])
  return {
    productOptions,
    fetchProductOptions,
  }
}
// 系统常量
export function useFetchConstantsApi() {
  const [constants, setConstants] = useState<Common.ConstantsType[]>([])
  const fetchConstants = useCallback(async (params: Common.FetchConstantsParams) => {
    try {
      const res = await Common.fetchConstantsApi(params)
      const { code, data } = res
      if (code === 200) {
        setConstants(data)
        return data
      }
    } catch (err) {}
    return []
  }, [])
  return {
    constants,
    fetchConstants,
  }
}
// 控件权限
export function useFetchResOperateApi() {
  const [operate, setOperate] = useState<Common.OperateType[]>([])
  const { userType } = useAuth()
  const fetchResOperate = useCallback(
    async (params: { resId: string }) => {
      try {
        const res = await Common.fetchResOperateApi(params)
        const { code, data } = res
        if (code === 200) {
          if (+userType === 0) {
            return
          }
          setOperate(data.operate)
        }
      } catch (err) {}
    },
    [userType],
  )

  return {
    fetchResOperate,
    operate,
    setOperate,
  }
}
// 车场下拉
export function useFetchParkingOptionsApi() {
  const [parkingOptions, setParkingOptions] = useState<Common.ParkingOptionsType[]>([])
  const fetchParkingOptions = useCallback(async (params: { projectIds: number[] }) => {
    try {
      const res = await Common.fetchParkingOptionsApi(params)
      const { code, data } = res
      if (code === 200) {
        setParkingOptions(data)
      }
    } catch (err) {}
  }, [])
  return {
    parkingOptions,
    setParkingOptions,
    fetchParkingOptions,
  }
}

// 停车月卡套餐下拉
export function useFetchParkCardPackageOptionsApi() {
  const [parkCardPackageOptions, setParkCardPackageOptions] = useState<
    Common.ParkCardPackageOptionsType[]
  >([])
  const fetchParkCardPackageOptions = useCallback(
    async (params: Common.FetchParkCardPackageOptionsParams) => {
      try {
        const res = await Common.fetchParkCardPackageOptionsApi(params)
        const { code, data } = res
        if (code === 200) {
          setParkCardPackageOptions(data)
        }
      } catch (err) {}
    },
    [],
  )
  return {
    parkCardPackageOptions,
    fetchParkCardPackageOptions,
  }
}

// 被访者下拉
export function useFetchIntervieweeOptionsApi() {
  const [intervieweeOptions, setIntervieweeOptions] = useState<Common.IntervieweeOptionsType[]>([])
  const fetchIntervieweeOptions = useCallback(
    async (params: Common.FetchIntervieweeOptionsParams) => {
      try {
        const res = await Common.fetchIntervieweeOptionsApi(params)
        const { code, data } = res
        if (code === 200) {
          setIntervieweeOptions(data)
        }
      } catch (err) {}
    },
    [],
  )
  return {
    intervieweeOptions,
    fetchIntervieweeOptions,
  }
}

//
export function useFetchSuppliersBySupplierTypeApi() {
  const [supplierOptions, setSupplierOptions] = useState<OptionsType[]>([])
  const fetchSuppliersBySupplierType = useCallback(async (params: { supplierType: number }) => {
    try {
      const res = await Common.fetchSuppliersBySupplierTypeApi(params)
      const { code, data } = res
      if (code === 200) {
        const options = data.map((item) => ({
          value: item.id,
          label: item.name,
        }))
        setSupplierOptions(options)
        return options
      }
    } catch (err) {}
  }, [])
  return {
    fetchSuppliersBySupplierType,
    supplierOptions,
  }
}

// 查询菜单权限
export function useCheckMenuAuthApi() {
  const checkMenuAuth = useCallback(async (params: { resCode: string }) => {
    try {
      const res = await Common.checkMenuAuthApi(params)
      const { code, data } = res
      if (code === 200) {
        if (!data) {
          message.info('您当前账号没有访问权限')
        }
        return data
      }
    } catch (err) {}
  }, [])
  return {
    checkMenuAuth,
  }
}

// 获取楼层结构树
export function useFetchFloorTreeApi() {
  const [buildingOptions, setBuildingOptions] = useState<any>([])
  const [buildingTree, setBuildingTree] = useState([])
  const fetchFloorTreeOptions = useCallback(
    async (params: { projectId: number; areaCode?: string }) => {
      try {
        const res: any = await Common.getFloorTreeApi(params)
        const { code, data } = res
        if (code === 200) {
          console.log(data)
          const buildingOp: any = []
          data.children.map((item: any) => {
            buildingOp.push({
              label: item.buildingName,
              value: item.buildingId,
              floorRangeList: item.floorRangeList ?? [],
            })
          })

          setBuildingOptions(buildingOp)
          setBuildingTree(data.children)

          return (
            data.children?.map((item: any) => ({
              ...item,
              label: item.buildingName,
              value: item.buildingId,
              code: item.buildingCode,
              isLeaf: item.children?.length === 0,
              children:
                item.children?.map((floor: any) => ({
                  ...floor,
                  label: floor.floorName,
                  value: floor.floorId,
                  code: floor.floorCode,
                })) ?? [],
            })) ?? []
          )
        }
      } catch (err) {}
    },
    [],
  )
  return {
    buildingTree,
    buildingOptions,
    setBuildingOptions,
    fetchFloorTreeOptions,
  }
}

// 设备房下拉
export function useFetchDeviceRoomApi() {
  const [deviceRoomOptions, setDeviceRoomOptions] = useState<
    { label: string; value: number; key: number; code: string }[]
  >([])
  const fetchDeviceRoomOptions = useCallback(
    async (params: { projectId: number; buildingId?: number }, success?: () => void) => {
      try {
        const res: any = await Common.queryDeviceRoomOptionsApi(params)
        const { code, data } = res
        if (code === 200) {
          const filterdata = data.map(
            (item: { houseId: number; houseCode: string; houseName: string }) => ({
              label: item.houseName,
              value: item.houseId,
              key: item.houseId,
              code: item.houseCode,
            }),
          )
          setDeviceRoomOptions(filterdata)
          success?.()
          return filterdata
        }
      } catch (err) {}
    },
    [],
  )
  return {
    deviceRoomOptions,
    fetchDeviceRoomOptions,
  }
}

export type DeviceTreeType = {
  title: string
  key: string
  dataId?: string
  dataType?: string
  projectId?: number
  extra?: any
  children: DeviceTreeType[]
}

function reconcileDevice(
  data: Common.ResFloorDeviceTree[],
  level = 1,
  list: any[] = [],
): DeviceTreeType[] {
  if (!data) {
    return []
  }
  return data.map((item) => {
    if (item.dataType === 'device') {
      list.push(item)
    }
    return {
      title: item.dataName,
      key: `${item.dataType}-${item.dataId}`,
      dataId: item.dataId,
      dataType: item.dataType,
      projectId: item.projectId,
      className: `level-${level}`,
      children: reconcileDevice(item.child, level + 1, list),
      extra: item.extra,
      disabled: item.dataType !== 'device' && !item.child?.length,
      deviceName: item.dataName,
    }
  })
}

function deleteNoneDevicePaths(node: DeviceTreeType) {
  if (node.children && node.children.length > 0) {
    for (let i = 0; i < node.children.length; i++) {
      deleteNoneDevicePaths(node.children[i])
      if (node.children[i].children.length === 0 && node.children[i].dataType !== 'device') {
        node.children.splice(i, 1)
        i--
      }
    }
  }
}

export function useFloorDeviceTree() {
  const [deviceTree, setDeviceTree] = useState<DeviceTreeType[]>([])

  const {
    run: getFloorDeviceTree,
    loading,
    data: allDeviceList = [],
  } = useRequest(
    async (params: Common.ReqFloorDeviceTree) => {
      try {
        setDeviceTree([])
        const res = await Common.getFloorDeviceTreeApi(params)
        const { code, data } = res
        if (code === 200) {
          const list = []
          const tree = reconcileDevice(data, 1, list)
          // const rst = tree.map(item => filterTree(item))
          // const virtualTree = {
          //   key: 'virtual-root',
          //   title: '虚拟根节点',
          //   dataType: 'virtual',
          //   children: tree
          // }
          // debugger
          deleteNoneDevicePaths(tree[0])
          console.log(tree, list)
          setDeviceTree(tree)
          return list
        }
      } catch (error) {}
    },
    { manual: true },
  )

  return {
    deviceTree,
    getFloorDeviceTree,
    loading,
    allDeviceList,
  }
}
