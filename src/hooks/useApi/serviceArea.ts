import { downloadExcel } from '@/utils/file'
import { ServiceArea } from '@api'
import { useRequest } from 'ahooks'

export function useServiceAreaOverviewApi() {
  const { run: getCarStatistics, data: carStatistics } = useRequest(
    async () => {
      const res = await ServiceArea.getCarStatisticsApi()
      if (res.code === 200 && res.data) {
        return {
          entryCarCount: Number(res.data.entryCarCount).toLocaleString(),
          exitCarCount: Number(res.data.exitCarCount).toLocaleString(),
          totalTraffic: Number(res.data.totalTraffic).toLocaleString(),
          onSiteCarCount: Number(res.data.onSiteCarCount).toLocaleString(),
        }
      }
      return {
        entryCarCount: '--',
        exitCarCount: '--',
        totalTraffic: '--',
        onSiteCarCount: '--',
      }
    },
    { manual: true },
  )

  const { run: getCarTrafficStatistics, data: trafficFlow = { inFlow: [], outFlow: [] } } =
    useRequest(
      async (params: { trafficType: number }) => {
        const res = await ServiceArea.getCarTrafficStatisticsApi(params)
        if (res.code === 200 && res.data) {
          return res.data
        }
        return { inFlow: [], outFlow: [] }
      },
      { manual: true },
    )

  const { run: getWarningStatistics, data: warningStatistics = { xAxis: [], yAxis: [] } } =
    useRequest(
      async (params: { trafficType: number }) => {
        const res = await ServiceArea.getWarningStatisticsApi(params)
        if (res.code === 200 && res.data) {
          return {
            xAxis: res.data.map((item) => item.xpos),
            yAxis: res.data.map((item) => item.flow),
          }
        }
        return {
          xAxis: [],
          yAxis: [],
        }
      },
      { manual: true },
    )

  const {
    run: getWorkOrderStatusCount,
    data: workOrderStatis = {
      total: '--',
      processing: '--',
      completed: '--',
      notAccepted: '--',
    },
  } = useRequest(
    async () => {
      const res = await ServiceArea.getWorkOrderStatusCountApi()
      if (res.code === 200 && res.data) {
        return res.data
      }
      return {
        total: '--',
        processing: '--',
        completed: '--',
        notAccepted: '--',
      }
    },
    { manual: true },
  )

  const { run: getWorkOrderList, data: workOrderList = [] } = useRequest(
    async () => {
      const res = await ServiceArea.getWorkOrderListApi()
      if (res.code === 200 && res.data) {
        return res.data
      }
      return []
    },
    { manual: true },
  )

  const { run: getWarningRealTimeList, data: alarmList = [] } = useRequest(
    async () => {
      const res = await ServiceArea.getWarningRealTimeListApi()
      if (res.code === 200 && res.data) {
        return res.data
      }
      return []
    },
    { manual: true },
  )

  const { run: getCarRealTimeRecords, data: carRecord = [] } = useRequest(
    async () => {
      const res = await ServiceArea.getCarRealTimeRecordsApi()
      if (res.code === 200 && res.data) {
        return res.data
      }
      return []
    },
    { manual: true },
  )

  return {
    getCarStatistics,
    carStatistics,
    getWarningStatistics,
    warningStatistics,
    getWorkOrderStatusCount,
    workOrderStatis,
    getWorkOrderList,
    workOrderList,
    getWarningRealTimeList,
    alarmList,
    getCarRealTimeRecords,
    carRecord,
    getCarTrafficStatistics,
    trafficFlow,
  }
}

export function useServiceCarRecordApi() {
  const {
    run: getCarRecordList,
    data: { total = 0, data: carRecordList = [] } = {},
    loading,
  } = useRequest(
    async (params: ServiceArea.ReqCarRecordPages & PageType) => {
      const res = await ServiceArea.getCarRecordPagesApi(params)
      if (res.code === 200 && res.data) {
        return res.data
      }
      return {
        total: 0,
        data: [],
      }
    },
    { manual: true },
  )

  const { run: exportCadrRecord, loading: exportLoading } = useRequest(
    async (params: ServiceArea.ReqCarRecordPages) => {
      const res = await (<any>ServiceArea.exportCadrRecordApi(params))
      if (res) {
        downloadExcel(res)
      }
    },
    { manual: true },
  )
  return {
    getCarRecordList,
    carRecordList,
    total,
    loading,
    exportCadrRecord,
    exportLoading,
  }
}
