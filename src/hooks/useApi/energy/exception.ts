/*
 * @Author: linqibin
 * @Date: 2024-07-08 15:11:58
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-12 09:39:52
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { EnergyException } from '@/api/energy'
import { useRequest } from 'ahooks'

export function useEnergySceneApi() {
  const {
    run: getEnergyScenePages,
    data: { data: pageData = [], total: pageTotal = 0 } = {},
    loading: pageLoading,
  } = useRequest(
    async (params: EnergyException.ReqEnergyScenePages) => {
      const res = await EnergyException.getEnergyScenePagesApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  const { run: addEnergyScene, loading: addLoading } = useRequest(
    async (params: EnergyException.ReqAddEnergyScene, onSuccess?: VoidFunction) => {
      const res = await EnergyException.addEnergySceneApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: updateEnergyScene, loading: updateLoading } = useRequest(
    async (params: EnergyException.ReqUpdateEnergyScene, onSuccess?: VoidFunction) => {
      const res = await EnergyException.updateEnergySceneApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: updateEnergySceneStatus, loading: statusLoading } = useRequest(
    async (params: EnergyException.ReqUpdateEnergySceneStatus, onSuccess?: VoidFunction) => {
      const res = await EnergyException.updateEnergySceneStatusApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { runAsync: deleteEnergyScene, loading: deleteLoading } = useRequest(
    async (params: { sceneId: number }, onSuccess?: VoidFunction) => {
      const res = await EnergyException.deleteEnergySceneApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: getEnergySceneDetail, data: sceneDetail } = useRequest(
    async (params: { sceneId: number }) => {
      const res = await EnergyException.getEnergySceneDetailApi(params)
      if (res.code === 200) {
        return res.data
      }
    },
    { manual: true },
  )

  return {
    getEnergyScenePages,
    pageData,
    pageTotal,
    pageLoading,
    addEnergyScene,
    addLoading,
    updateEnergyScene,
    updateLoading,
    updateEnergySceneStatus,
    statusLoading,
    deleteEnergyScene,
    deleteLoading,
    getEnergySceneDetail,
    sceneDetail,
  }
}

export function useEnergySceneLogApi() {
  const {
    run: getEnergySceneRunLogPages,
    data: { data: pageData = [], total: pageTotal = 0 } = {},
    loading: pageLoading,
  } = useRequest(
    async (params: EnergyException.ReqEnergySceneRunLogPages) => {
      const res = await EnergyException.getEnergySceneRunLogPagesApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  const {
    run: getEnergySceneRunLogInfo,
    data: logInfo = [],
    loading: infoLoading,
  } = useRequest(
    async (params: { logId: number }) => {
      const res = await EnergyException.getEnergySceneRunLogInfoApi(params)
      if (res.code === 200) {
        return res.data
      }
      return []
    },
    { manual: true },
  )

  return {
    getEnergySceneRunLogPages,
    pageData,
    pageTotal,
    pageLoading,
    getEnergySceneRunLogInfo,
    infoLoading,
    logInfo,
  }
}

export function useEnergyExceptionApi() {
  const {
    run: getEnergyExceptionList,
    data: { data: pageData = [], total: pageTotal = 0 } = {},
    loading: pageLoading,
  } = useRequest(
    async (params: EnergyException.ReqEnergyExceptionList) => {
      const res = await EnergyException.getEnergyExceptionListApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  const { run: removeAlarm, loading: removeAlarmLoading } = useRequest(
    async (params: EnergyException.ReqRemoveEnergyAlarm, onSuccess?: VoidFunction) => {
      const res = await EnergyException.removeEnergyAlarmApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  return {
    getEnergyExceptionList,
    pageData,
    pageTotal,
    pageLoading,
    removeAlarm,
    removeAlarmLoading,
  }
}

export function useEnergyWorkOrderApi() {
  const { runAsync: createEnergyExceptionWorkOrder, loading: createLoading } = useRequest(
    async (
      params: EnergyException.ReqCreateEnergyExceptionWorkOrder,
      onSuccess?: (workOrderId: number) => void,
    ) => {
      const res = await EnergyException.createEnergyExceptionWorkOrderApi(params)
      if (res.code === 200) {
        onSuccess?.(res.data)
        return res.data
      }
    },
    { manual: true },
  )

  const { run: updateWorkOrderId, loading: updateLoading } = useRequest(
    async (params: EnergyException.ReqUpdateWorkOrderId, onSuccess?: VoidFunction) => {
      const res = await EnergyException.updateWorkOrderIdApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: getEnergyExceptionWorkOrderDetail, data: workOrderDetail } = useRequest(
    async (params: EnergyException.ReqEnergyExceptionWorkOrderDetail) => {
      const res = await EnergyException.getEnergyExceptionWorkOrderDetailApi(params)
      if (res.code === 200) {
        return res.data
      }
    },
    { manual: true },
  )

  return {
    createEnergyExceptionWorkOrder,
    createLoading,
    updateLoading,
    updateWorkOrderId,
    getEnergyExceptionWorkOrderDetail,
    workOrderDetail,
  }
}
