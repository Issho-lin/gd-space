/*
 * @Author: linqibin
 * @Date: 2023-07-07 10:52:13
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 17:37:41
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { WorkOrderRepair } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useCallback, useEffect, useMemo, useState } from 'react'

export function useRepairOrderApi() {
  const [repairOrderStatis, setRepairOrderStatis] = useState<WorkOrderRepair.ResRepairOrderStatis>()

  const statisticsData = useMemo(() => {
    return [
      {
        value: (repairOrderStatis?.totalNum ?? 0).toLocaleString(),
        label: '全部',
      },
      {
        value: (repairOrderStatis?.waitAcceptNum ?? 0).toLocaleString(),
        label: '待接单',
      },
      // {
      //   value: (repairOrderStatis?.contactNum ?? 0).toLocaleString(),
      //   label: '与客户联系/上门',
      // },
      {
        value: (repairOrderStatis?.repairNum ?? 0).toLocaleString(),
        label: '维修处理',
      },
      // {
      //   value: (repairOrderStatis?.finishCheckingNum ?? 0).toLocaleString(),
      //   label: '完成确认',
      // },
      {
        value: (repairOrderStatis?.managerNum ?? 0).toLocaleString(),
        label: '主管处理',
      },
      {
        value: (repairOrderStatis?.finishNum ?? 0).toLocaleString(),
        label: '已完成',
      },
      {
        value: (repairOrderStatis?.closeNum ?? 0).toLocaleString(),
        label: '已关闭',
      },
    ]
  }, [repairOrderStatis])

  const { runAsync: getRepairOrderStatis, loading: statLoading } = useRequest(async (params: WorkOrderRepair.ReqRepairOrderStatis) => {
    try {
      const res = await WorkOrderRepair.getRepairOrderStatisApi(params)
      const { code, data } = res
      if (code === 200) {
        setRepairOrderStatis(data)
        return data
      }
    } catch (error) {}
  }, { manual: true })

  const addRepairOrderApi = useRequest(
    async (params: WorkOrderRepair.ReqAddRepairOrder, onSuccess?: VoidFunction) => {
      try {
        const res = await WorkOrderRepair.addRepairOrderApi(params)
        const { code, data } = res
        if (code === 200) {
          onSuccess?.()
          return data
        }
      } catch (error) {}
    },
    { manual: true }
  )

  return {
    getRepairOrderStatis,
    statisticsData,
    addRepairOrderApi,
    statLoading
  }
}

function reconcile(
  data: WorkOrderRepair.ResRepairTypeTree[],
  parentId?: number,
  parentName?: string,
): any {
  return data.map((item) => ({
    ...item,
    key: item.id,
    title: item.name,
    parentId,
    parentName,
    className: item.enableStatus === 0 ? 'disabled' : '',
    children: Array.isArray(item.childTree) ? reconcile(item.childTree, item.id, item.name) : null,
  }))
}

export function useRepairTypeApi() {
  const [repairTypeTree, setRepairTypeTree] = useState<any[]>([])

  const getRepairTypeTree = useCallback(async () => {
    try {
      const res = await WorkOrderRepair.getRepairTypeTreeApi()
      const { code, data } = res
      if (code === 200) {
        setRepairTypeTree(reconcile(data))
        return data
      }
    } catch (error) {}
  }, [])

  /** 新增维修种类 */
  const addRepairType = useCallback(
    async (params: WorkOrderRepair.ReqAddRepairType, onSuccess?: VoidFunction) => {
      try {
        const res = await WorkOrderRepair.addRepairTypeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          return true
        }
      } catch (error) {}
    },
    [],
  )

  /** 编辑维修种类 */
  const editRepairType = useCallback(
    async (params: WorkOrderRepair.ReqAddRepairType & { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await WorkOrderRepair.editRepairTypeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          return true
        }
      } catch (error) {}
    },
    [],
  )

  /** 删除维修种类 */
  const deleteRepairType = useCallback(async (params: { id: number }, onSuccess?: VoidFunction) => {
    try {
      const res = await WorkOrderRepair.deleteRepairTypeApi(params)
      const { code } = res
      if (code === 200) {
        onSuccess?.()
        return true
      }
    } catch (error) {}
  }, [])

  /** 启用/禁用 */
  const enableRepairType = useCallback(
    async (params: WorkOrderRepair.ReqEnableRepairType, onSuccess?: VoidFunction) => {
      try {
        const res = await WorkOrderRepair.enableRepairTypeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          return true
        }
      } catch (error) {}
    },
    [],
  )

  const [repairTypeInfo, setRepairTypeInfo] = useState<WorkOrderRepair.ResRepairTypeInfo>()
  /** 获取维修种类默认设置 */
  const { runAsync: getRepairTypeInfo, loading: infoLoading } = useRequest(async (params: { id: number }) => {
    try {
      const res = await WorkOrderRepair.getRepairTypeDefaultApi(params)
      const { code, data } = res
      if (code === 200) {
        setRepairTypeInfo(data)
        return data
      }
    } catch (error) {}
  }, { manual: true })

  return {
    getRepairTypeTree,
    repairTypeTree,
    addRepairType,
    editRepairType,
    deleteRepairType,
    enableRepairType,
    getRepairTypeInfo,
    repairTypeInfo,
    infoLoading
  }
}

export function useRepairTypeProjectApi() {
  const [relatedProjectList, setRelatedProject] = useState<WorkOrderRepair.ResRelatedProject[]>([])
  const [total, setTotal] = useState(0)
  /** 获取维修种类关联项目 */
  const { runAsync: getRelatedProjectList, loading } = useRequest(
    async (params: { repairTypeId: number } & PageType) => {
      try {
        const res = await WorkOrderRepair.getRelatedProjectListApi(params)
        const { code, data } = res
        if (code === 200) {
          setRelatedProject(data.records)
          setTotal(data.total)
          return data
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const [unRelatedProjectList, setUnRelatedProject] = useState<
    WorkOrderRepair.ResUnRelatedProject[]
  >([])
  /** 获取维修种类未关联项目 */
  const getUnRelatedProjectList = useCallback(async (params: { repairTypeId: number }) => {
    try {
      const res = await WorkOrderRepair.getUnRelatedProjectListApi(params)
      const { code, data } = res
      if (code === 200) {
        setUnRelatedProject(data)
        return data
      }
    } catch (error) {}
  }, [])

  /** 关联项目 */
  const dispatchRelatedProject = useRequest(
    async (params: WorkOrderRepair.ReqRelatedProject, onSuccess?: VoidFunction) => {
      try {
        const res = await WorkOrderRepair.relatedProjectApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          return true
        }
      } catch (error) {}
    },
    { manual: true }
  )

  /** 编辑关联项目 */
  const dispatchEditRelatedProject = useRequest(
    async (params: WorkOrderRepair.ReqEditRelatedProject, onSuccess?: VoidFunction) => {
      try {
        const res = await WorkOrderRepair.editRelatedProjectApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          return true
        }
      } catch (error) {}
    },
    { manual: true }
  )

  /** 取消关联 */
  const dispatchUnRelatedProject = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await WorkOrderRepair.cancelRelatedProjectApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          return true
        }
      } catch (error) {}
    },
    [],
  )

  return {
    total,
    loading,
    getRelatedProjectList,
    relatedProjectList,
    unRelatedProjectList,
    getUnRelatedProjectList,
    dispatchRelatedProject,
    dispatchUnRelatedProject,
    dispatchEditRelatedProject,
  }
}

function buildTree(
  data: WorkOrderRepair.ResRepairTypeList[],
  parentId?: number,
  parentName?: string,
): any {
  return data.map((item) => ({
    ...item,
    key: item.id,
    value: item.id,
    title: item.name,
    parentId,
    parentName,
    disabled: item.isOpen === 0,
    children: Array.isArray(item.childTree) ? buildTree(item.childTree, item.id, item.name) : null,
  }))
}

export function useRepairTypeList() {
  const [repairTypeList, setRepairTypeList] = useState<any[]>([])
  const getRepairTypeList = useCallback(async () => {
    try {
      const res = await WorkOrderRepair.getRepairTypeListApi()
      const { code, data } = res
      if (code === 200) {
        setRepairTypeList(buildTree(data))
        return data
      }
    } catch (error) {}
  }, [])

  useEffect(() => {
    getRepairTypeList()
  }, [getRepairTypeList])
  return {
    repairTypeList,
    getRepairTypeList,
  }
}

export function useRepairMaterialsApi() {
  const [pickUpMaterialsRecord, setPickUpMaterialsRecord] = useState<
    WorkOrderRepair.ResPickUpMaterialsRecord['materialsRecordVOList']
  >([])
  /** 获取领料记录 */
  const getPickUpMaterialsRecord = useCallback(async (params: { id: number }) => {
    try {
      const res = await WorkOrderRepair.getPickUpMaterialsRecordApi(params)
      const { code, data } = res
      if (code === 200) {
        setPickUpMaterialsRecord(
          data?.materialsRecordVOList.map((item) => ({
            ...item,
            materialsVOList: item.materialsVOList.map((material) => ({
              ...material,
              lockFlag: item.lockFlag,
              recordId: item.id,
            })),
          })) || [],
        )
        return data
      }
    } catch (error) {}
  }, [])

  /** 领料 */
  const dispatchPickUpMaterials = useRequest(
    async (params: WorkOrderRepair.ReqPickUpMaterials, onSuccess?: VoidFunction) => {
      try {
        const res = await WorkOrderRepair.pickUpMaterialsApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          return true
        }
      } catch (error) {}
    },
    { manual: true }
  )

  /** 领料取消/退回 */
  const dispatchCancelPickUpMaterials = useCallback(
    async (params: WorkOrderRepair.ReqCancelPickUpMaterials, onSuccess?: VoidFunction) => {
      try {
        const res = await WorkOrderRepair.cancelPickUpMaterialsApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          return true
        }
      } catch (error) {}
    },
    [],
  )

  return {
    getPickUpMaterialsRecord,
    pickUpMaterialsRecord,
    dispatchPickUpMaterials,
    dispatchCancelPickUpMaterials,
  }
}

export function useRepairOrderDetail() {
  const [repairOrderDetail, setRepairOrderDetail] = useState<WorkOrderRepair.ResRepairOrderDetail>()

  /** 获取维修单详情 */
  const getRepairOrderDetail = useCallback(async (params: { id: number }) => {
    try {
      const res = await WorkOrderRepair.getRepairOrderDetailApi(params)
      const { code, data } = res
      if (code === 200) {
        setRepairOrderDetail(data)
        return data
      }
    } catch (error) {}
  }, [])

  return {
    repairOrderDetail,
    getRepairOrderDetail,
  }
}

export function useRepairOrderHandle() {
  /** 维修处理查询 */
  const [workRepairCheckVO, setWorkRepairCheckVO] = useState<
    WorkOrderRepair.ResRepairOrderHandle['workRepairCheckVO']
  >({
    totalWorkHour: 0,
    repairTypeList: [],
  })
  const [workRepairCheckStaffRecordsVO, setWorkRepairCheckStaffRecordsVO] = useState<
    WorkOrderRepair.ResRepairOrderHandle['workRepairCheckStaffRecordsVO']
  >({
    realTotalWorkHour: 0,
    repairPersonList: [],
  })
  const [materialsRecordInfoVOList, setMaterialsRecordInfoVOList] = useState<
    WorkOrderRepair.ResRepairOrderHandle['materialsRecordInfoVOList']
  >([])

  const getRepairOrderHandleList = useCallback(async (params: { id: number }) => {
    try {
      const res = await WorkOrderRepair.getRepairOrderHandleListApi(params)
      const { code, data } = res
      if (code === 200) {
        setWorkRepairCheckVO(data.workRepairCheckVO)
        setWorkRepairCheckStaffRecordsVO(data.workRepairCheckStaffRecordsVO)
        setMaterialsRecordInfoVOList(data.materialsRecordInfoVOList)
        return data
      }
    } catch (error) {}
  }, [])

  /** 维修处理确认 */
  const dispatchRepairOrderHandle = useRequest(
    async (params: WorkOrderRepair.ReqRepairOrderHandle, onSuccess?: VoidFunction) => {
      try {
        const res = await WorkOrderRepair.repairOrderHandleApi(params)
        const { code } = res

        if (code === 200) {
          onSuccess?.()
          return true
        }
      } catch (error) {}
    },
    { manual: true }
  )

  /** 联系客户上门 */
  const dispatchContactCustomer = useRequest(
    async (params: WorkOrderRepair.ReqContactCustomer, onSuccess?: VoidFunction) => {
      try {
        const res = await WorkOrderRepair.contactCustomerApi(params)
        const { code } = res

        if (code === 200) {
          onSuccess?.()
          return true
        }
      } catch (error) {}
    },
    { manual: true }
  )

  return {
    workRepairCheckVO,
    workRepairCheckStaffRecordsVO,
    materialsRecordInfoVOList,
    getRepairOrderHandleList,
    dispatchRepairOrderHandle,
    dispatchContactCustomer,
  }
}
