import { useRequest } from 'ahooks'
import * as Overview from '@/api/facility/overview'

export function useOverviewApi() {
  /** 设备统计 */
  const {
    run: fetchDeviceStatistic,
    loading: deviceLoading,
    data: deviceData,
  } = useRequest(
    async (params: Overview.ReqDeviceStatistic) => {
      try {
        const res = await Overview.getDeviceStatisticApi(params)
        const { code, data } = res
        if (code === 200 && data) {
          return [
            { label: '设备总数', value: data.total.toLocaleString() },
            // { label: '未激活数', value: data.notActive ? data.notActive.toLocaleString() : '--' },
            { label: '设备运行数', value: data.onLine.toLocaleString() },
            { label: '离线数', value: data.offLine.toLocaleString() },
            { label: '告警总数', value: data.alarmCount.toLocaleString() },
          ]
        }
        return [
          { label: '设备总数', value: '--' },
          // { label: '未激活数', value: '--' },
          { label: '设备运行数', value: '--' },
          { label: '离线数', value: '--' },
          { label: '告警总数', value: '--' },
        ]
      } catch (error) {}
    },
    { manual: true },
  )

  /** 工单统计 */
  const {
    run: fetchWorkOrderCount,
    loading: workOrderLoading,
    data: workOrderData,
  } = useRequest(
    async (params: Overview.ReqWorkOrderCount) => {
      try {
        const res = await Overview.getWorkOrderCountApi(params)
        const { code, data } = res
        if (code === 200 && data) {
          return [
            {
              name: '已完成',
              value: data.completedCount ?? 0,
              itemStyle: { color: '#71A8FD', borderRadius: 10 },
            },
            {
              name: '未完成',
              value: data.unfinishedCount ?? 0,
              itemStyle: { color: '#FCDD8D', borderRadius: 10 },
            },
            {
              name: '已关闭',
              value: data.closeCount ?? 0,
              itemStyle: { color: '#95D68D', borderRadius: 10 },
            },
          ]
        }
        return [
          {
            name: '已完成',
            value: 0,
            itemStyle: { color: '#71A8FD', borderRadius: 10 },
          },
          {
            name: '未完成',
            value: 0,
            itemStyle: { color: '#FCDD8D', borderRadius: 10 },
          },
          {
            name: '已关闭',
            value: 0,
            itemStyle: { color: '#95D68D', borderRadius: 10 },
          },
        ]
      } catch (error) {}
    },
    { manual: true },
  )

  /** 巡检/保养任务统计 */
  const {
    runAsync: fetchInspectionTaskCount,
    loading: inspectionLoading,
    data: inspectionData,
  } = useRequest(
    async (params: Overview.ReqInspectionTaskCount) => {
      try {
        const res = await Overview.getInspectionTaskCountApi(params)
        const { code, data } = res
        if (code === 200 && data) {
          return [
            {
              name: '已完成（期限内）',
              value: data.completeCount,
              itemStyle: { color: '#71A8FD' },
            },
            {
              name: '未完成（期限内）',
              value: data.uncompletedCount,
              itemStyle: { color: '#6CD4E5' },
            },
            {
              name: '逾期未完成',
              value: data.overCompletedCount,
              itemStyle: { color: ' #EE683B' },
            },
          ]
        }
        console.log(data, params)
        return [
          {
            name: '已完成（期限内）',
            value: 0,
            itemStyle: { color: '#71A8FD' },
          },
          {
            name: '未完成（期限内）',
            value: 0,
            itemStyle: { color: '#6CD4E5' },
          },
          {
            name: '逾期未完成',
            value: 0,
            itemStyle: { color: ' #EE683B' },
          },
        ]
      } catch (error) {}
    },
    { manual: true },
  )

  /** 门禁流量统计 */
  const {
    run: fetchTimeFlowDay,
    loading: timeFlowLoading,
    data: timeFlowData = { xAxis: [], yAxis: [] },
  } = useRequest(
    async (params: Overview.ReqTimeFlowDay) => {
      try {
        const res = await Overview.getTimeFlowDayApi(params)
        const { code, data } = res
        if (code === 200 && data) {
          return {
            xAxis: data.dayFlow.map((item) => item.xpos),
            yAxis: data.dayFlow.map((item) => item.flow),
          }
        }
        return {
          xAxis: [],
          yAxis: [],
        }
      } catch (error) {}
    },
    { manual: true },
  )

  /** 车行流量统计 */
  const {
    run: fetchTrafficFlowCount,
    loading: trafficFlowLoading,
    data: trafficFlowData = {
      xAxis: [],
      inFlow: [],
      outFlow: [],
    },
  } = useRequest(
    async (params: Overview.ReqTrafficFlowCount) => {
      try {
        const res = await Overview.getTrafficFlowCountApi(params)
        const { code, data } = res
        if (code === 200 && data) {
          return {
            xAxis: data.inFlow.map((item) => item.xpos),
            inFlow: data.inFlow.map((item) => item.flow),
            outFlow: data.outFlow.map((item) => item.flow),
          }
        }
        return {
          xAxis: [],
          inFlow: [],
          outFlow: [],
        }
      } catch (error) {}
    },
    { manual: true },
  )

  return {
    deviceData,
    workOrderData,
    inspectionData,
    timeFlowData,
    trafficFlowData,
    deviceLoading,
    workOrderLoading,
    inspectionLoading,
    timeFlowLoading,
    trafficFlowLoading,
    fetchDeviceStatistic,
    fetchWorkOrderCount,
    fetchInspectionTaskCount,
    fetchTimeFlowDay,
    fetchTrafficFlowCount,
  }
}
