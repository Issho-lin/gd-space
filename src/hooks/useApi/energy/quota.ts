import { EnergyQuota } from '@/api/energy'
import { useRequest } from 'ahooks'
import { useEffect, useRef, useState } from 'react'

export function useQuotaPlanApi() {
  const {
    run: getQuotaPlanPage,
    loading: pageLoading,
    data: { data: quotaPlanPages = [], total: quotaPlanTotal = 0 } = {},
  } = useRequest(
    async (params: EnergyQuota.ReqQuotaPlanPage) => {
      const res = await EnergyQuota.getQuotaPlanPageApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  const { runAsync: deleteQuotaPlan, loading: deleteLoading } = useRequest(
    async (params: { quotaPlanId: number }, onSuccess?: VoidFunction) => {
      const res = await EnergyQuota.deleteQuotaPlanApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: addQuotaPlan, loading: addLoading } = useRequest(
    async (params: EnergyQuota.ReqAddQuotaPlan, onSuccess?: VoidFunction) => {
      const res = await EnergyQuota.addQuotaPlanApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: updateQuotaPlan, loading: updateLoading } = useRequest(
    async (params: EnergyQuota.ReqUpdateQuotaPlan, onSuccess?: VoidFunction) => {
      const res = await EnergyQuota.updateQuotaPlanApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  return {
    getQuotaPlanPage,
    pageLoading,
    quotaPlanPages,
    quotaPlanTotal,
    deleteQuotaPlan,
    deleteLoading,
    addQuotaPlan,
    addLoading,
    updateQuotaPlan,
    updateLoading,
  }
}

export function useQuotaPlanInfoApi() {
  const { runAsync: getQuotoPlanBasicInfo, data: basicInfo } = useRequest(
    async (params: { quotaPlanId: number }) => {
      const res = await EnergyQuota.getQuotoPlanBasicInfoApi(params)
      if (res.code === 200) {
        return res.data
      }
      return null
    },
    { manual: true },
  )
  const { runAsync: getQuotoPlanPreBasicInfo, data: preBasicInfo } = useRequest(
    async (params: EnergyQuota.ReqQuotoPlanPreBasicInfo) => {
      const res = await EnergyQuota.getQuotoPlanPreBasicInfoApi(params)
      if (res.code === 200) {
        return res.data
      }
      return null
    },
    { manual: true },
  )
  return { getQuotoPlanBasicInfo, basicInfo, getQuotoPlanPreBasicInfo, preBasicInfo }
}

export function useQuotaCalendarApi() {
  const {
    runAsync: getQuotaCalendar,
    loading: calendarLoading,
    data: calendarData,
  } = useRequest(
    async (params: EnergyQuota.ReqQuotaCalendar) => {
      const res = await EnergyQuota.getQuotaCalendarApi(params)
      if (res.code === 200) {
        return res.data.map((item) => ({ ...item, oldDateType: item.dateType })) ?? []
      }
      return []
    },
    { manual: true },
  )

  return {
    getQuotaCalendar,
    calendarData,
    calendarLoading,
  }
}

export function useEnergyTypeList(projectId?: number) {
  const energyTypeMap = useRef(new Map())
  const { run, data: energyTypeList } = useRequest(
    async (params: { projectId: number }) => {
      const res = await EnergyQuota.getEnergyTypeListApi(params)
      if (res.code === 200 && res.data) {
        return res.data.map((item) => {
          energyTypeMap.current.set(item.id, item.typeName)
          return { label: item.typeName, value: item.id, extra: item.basicUnitKwh }
        })
      }
      return []
    },
    { manual: true },
  )
  useEffect(() => {
    if (projectId) {
      run({ projectId })
    }
  }, [projectId, run])
  return {
    energyTypeList,
    energyTypeMap,
    getEnergyTypeList: run,
  }
}

function generateModelSubItemTree(data: EnergyQuota.ResModelSubItemTree[]) {
  return data.map((item) => ({
    label: item.subItemName,
    value: item.id,
    key: item.id,
    title: item.subItemName,
    isLeaf: !item.hasChild,
    children: item.children?.length ? generateModelSubItemTree(item.children) : [],
  }))
}

export function useEnergyModelApi() {
  const { runAsync: getModelList, data: modelList } = useRequest(
    async (params: EnergyQuota.ReqModelList) => {
      const res = await EnergyQuota.getModelListApi(params)
      const { code } = res
      if (code === 200) {
        return res.data.map((item) => ({
          label: item.modelName,
          value: item.id,
          level: 1,
          isLeaf: false,
          extra: item.basicUnit,
        }))
      }
      return []
    },
    { manual: true },
  )

  const { runAsync: getModelSubItemTree, data: subItemTree } = useRequest(
    async (params: { modelId: number }) => {
      if (typeof params.modelId === 'undefined') {
        return []
      }
      const res = await EnergyQuota.getModelSubItemTreeApi(params)
      if (res.code === 200 && res.data) {
        console.log(res.data)
        return generateModelSubItemTree([res.data])
      }
      return []
    },
    { manual: true },
  )

  return {
    getModelList,
    modelList,
    getModelSubItemTree,
    subItemTree,
  }
}

export function useQuotaMonitorApi() {
  const {
    run: getQutoMonitorPages,
    loading: pageLoading,
    data: { total = 0, data: monitorPages = [] } = {},
  } = useRequest(
    async (params: EnergyQuota.ReqQutoMonitorPages) => {
      const res = await EnergyQuota.getQutoMonitorPagesApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  const {
    run: getQutoMonitorHour,
    loading: hourLoading,
    data: monitorHour = [],
  } = useRequest(
    async (params: EnergyQuota.ReqQutoMonitorHour) => {
      const res = await EnergyQuota.getQutoMonitorHourApi(params)
      if (res.code === 200 && res.data.length) {
        return res.data
      }
      return new Array(24).fill(0).map((_, idx) => {
        const time = String(idx).padStart(2, '0')
        return {
          timeRange: `${time}:00~${time}:59`,
          hourTime: time,
        }
      })
    },
    { manual: true },
  )

  const { run: getReportApi, data: reportData = { abnormalDays: [] } } = useRequest(
    async (params: { quotaPlanId: number; dayTime: string }) => {
      const res: any = await EnergyQuota.getReportApi(params)
      if (res.code === 200) {
        return res.data
      }

      return { abnormalDays: [] }
    },
    { manual: true },
  )

  return {
    getQutoMonitorPages,
    total,
    monitorPages,
    getQutoMonitorHour,
    pageLoading,
    hourLoading,
    monitorHour,
    getReportApi,
    reportData,
  }
}

export function useDayMonitorApi() {
  const [dayEnergyMap, setDayEnergyMap] = useState<Map<string, EnergyQuota.ResDayMonitor>>(
    new Map(),
  )
  const { run: getDayMonitor, data: dayEnergy } = useRequest(
    async (params: EnergyQuota.ReqDayMonitor) => {
      if (dayEnergyMap.has(params.dayTime)) {
        return dayEnergyMap.get(params.dayTime)
      }
      const res = await EnergyQuota.getDayMonitorApi(params)
      if (res.code === 200) {
        setDayEnergyMap((pre) => {
          pre.set(params.dayTime, res.data)
          return new Map(pre)
        })
        return res.data
      }
    },
    { manual: true },
  )

  return { getDayMonitor, dayEnergy, dayEnergyMap }
}

export function useQuotaPlanListApi() {
  const { run: getQuotaPlanList, data: quotaPlanList = [] } = useRequest(
    async (params: EnergyQuota.ReqQuotaPlanList) => {
      const res = await EnergyQuota.getQuotaPlanListApi(params)
      if (res.code === 200) {
        return res.data.map((item) => ({
          label: item.planName,
          value: item.quotaPlanId,
          extra: item,
        }))
      }
      return []
    },
    { manual: true },
  )

  return { getQuotaPlanList, quotaPlanList }
}
