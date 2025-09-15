import { WorkOrderOverview } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useMemo } from 'react'

export function useWorkOrderOverview() {
  const {
    run: getAssetDeviceTypeCount,
    data: assetDeviceTypeCount = {
      yAxis: [],
      xAxis: [],
    },
  } = useRequest(
    async (params: WorkOrderOverview.ReqAssetDeviceTypeCount) => {
      const res = await WorkOrderOverview.getAssetDeviceTypeCountApi(params)
      if (res.code === 200 && res.data) {
        return {
          yAxis: res.data.map((item) => item.typeCount),
          xAxis: res.data.map((item) => item.typeName),
        }
      }
      return {
        yAxis: [],
        xAxis: [],
      }
    },
    { manual: true },
  )

  const { run: getWorkOrderTypeCount, data: workOrderTypeCount = [] } = useRequest(
    async (params: WorkOrderOverview.ReqWorkOrderTypeCount) => {
      const res = await WorkOrderOverview.getWorkOrderTypeCountApi(params)
      const color = ['#71A8FD', '#6CD4E5', ' #EE683B']
      if (res.code === 200 && res.data) {
        return res.data.map((item, index) => {
          return {
            name: item.typeName,
            value: item.typeCount,
            itemStyle: { color: color[index] },
          }
        })
      }
      return [
        {
          name: '维修工单',
          value: 0,
          itemStyle: { color: color[0] },
        },
        {
          name: '告警工单',
          value: 0,
          itemStyle: { color: color[1] },
        },
        {
          name: '能源异常工单',
          value: 0,
          itemStyle: { color: color[2] },
        },
      ]
    },
    { manual: true },
  )

  const { run: getWorkOrderCount, data: workOrderCount } = useRequest(
    async (params: WorkOrderOverview.ReqWorkOrderCount) => {
      const res = await WorkOrderOverview.getWorkOrderCountApi(params)
      if (res.code === 200) {
        return res.data
      }
    },
    { manual: true },
  )

  const statisData = useMemo(() => {
    if (workOrderCount) {
      return [
        {
          label: '工单总数',
          value: Number(workOrderCount.totalWorkOrderCount).toLocaleString(),
        },
        {
          label: '已完成数',
          value: Number(
            Number(workOrderCount.completedInTimeCount) +
              Number(workOrderCount.completedOverTimeCount),
          ).toLocaleString(),
        },
        {
          label: '超时领取数',
          value: Number(workOrderCount.overTimeReceiverCount).toLocaleString(),
        },
        {
          label: '超时执行数',
          value: Number(workOrderCount.overTimeExecCount).toLocaleString(),
        },
        {
          label: '超时审核数',
          value: Number(workOrderCount.overTimeAuditCount).toLocaleString(),
        },
      ]
    }
    return [
      {
        label: '工单总数',
        value: '--',
      },
      {
        label: '已完成数',
        value: '--',
      },
      {
        label: '超时领取数',
        value: '--',
      },
      {
        label: '超时执行数',
        value: '--',
      },
      {
        label: '超时审核数',
        value: '--',
      },
    ]
  }, [workOrderCount])

  const finishedData = useMemo(() => {
    return [
      {
        name: '已完成（期限内）',
        value: Number(workOrderCount?.completedInTimeCount || 0),
        itemStyle: { color: '#71A8FD', borderRadius: 20 },
      },
      {
        name: '已完成（逾期）    ',
        value: Number(workOrderCount?.completedOverTimeCount || 0),
        itemStyle: { color: '#f6f6f6' },
      },
    ]
  }, [workOrderCount])

  const unFinishedData = useMemo(() => {
    return [
      {
        name: '未完成（期限内）',
        value: Number(workOrderCount?.unfinishedInTimeCount || 0),
        itemStyle: { color: '#EE683B', borderRadius: 20 },
      },
      {
        name: '未完成（逾期）    ',
        value: Number(workOrderCount?.unfinishedOverTimeCount || 0),
        itemStyle: { color: '#f6f6f6' },
      },
    ]
  }, [workOrderCount])

  return {
    getAssetDeviceTypeCount,
    assetDeviceTypeCount,
    getWorkOrderTypeCount,
    workOrderTypeCount,
    getWorkOrderCount,
    workOrderCount,
    statisData,
    finishedData,
    unFinishedData,
  }
}
