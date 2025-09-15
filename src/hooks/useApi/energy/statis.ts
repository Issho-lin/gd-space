/*
 * @Author: linqibin
 * @Date: 2024-12-31 10:29:36
 * @LastEditors: liuyue
 * @LastEditTime: 2025-01-13 11:02:09
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { EnergyStatis } from '@/api/energy'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
import { message } from 'antd'
import { useMemo, useState } from 'react'

export function useEnergyStatisApi() {
  const [dataList, setDataList] = useState<EnergyStatis.ResEnergyConsumptionStatistics[]>([])
  const { run: getEnergyConsumptionStatistics, loading: listLoading } = useRequest(
    async (params: EnergyStatis.ReqEnergyConsumptionStatistics) => {
      const res = await EnergyStatis.getEnergyConsumptionStatisticsApi(params)
      if (res.code === 200) {
        setDataList(res.data)
        return res.data
      }
    },
    { manual: true },
  )

  const { run: exportEnergyConsumptionStatistics, loading: downloading } = useRequest(
    async (params: EnergyStatis.ReqEnergyConsumptionStatistics) => {
      const res = await (<any>EnergyStatis.exportEnergyConsumptionStatisticsApi(params))
      if (res) {
        downloadExcel(res)
      }
    },
    { manual: true },
  )

  return {
    dataList,
    setDataList,
    listLoading,
    getEnergyConsumptionStatistics,
    exportEnergyConsumptionStatistics,
    downloading,
  }
}

export function useElectricityQualityApi() {
  const { run: getElectricityDataType, data: dataType = [] } = useRequest(
    async () => {
      const res = await EnergyStatis.getElectricityDataTypeApi()
      if (res.code === 200) {
        console.log(res.data)
        return res.data.map((item) => ({
          label: item.name,
          value: item.code,
          extra: item.unit,
        }))
      }
    },
    { manual: true },
  )

  const { run: getEnergyModelDataType, data: modelDataType = [] } = useRequest(
    async (params: { businessCode: string }) => {
      const res = await EnergyStatis.getEnergyModelDataTypeApi(params)
      if (res.code === 200 && res.data?.length) {
        return res.data
      }
      return []
    },
    { manual: true },
  )

  const columns = useMemo(() => {
    return [
      { key: 'deviceCode', title: '设备编码' },
      { key: 'meterName', title: '表名称' },
      ...modelDataType.map((item) => ({
        key: item.code,
        title: `${item.name} ${item.unit ? `(${item.unit})` : ''}`,
      })),
      { key: 'timePeriod', title: '时间' },
    ]
  }, [modelDataType])

  const {
    run: getElectricityQuality,
    data: dataSource = [],
    loading,
  } = useRequest(
    async (params: EnergyStatis.ReqElectricityQuality) => {
      const res = await EnergyStatis.getElectricityQualityApi(params)
      if (res.code === 200) {
        console.log(res.data)
        return res.data
      }
      return []
    },
    { manual: true },
  )

  return {
    getElectricityDataType,
    dataType,
    getEnergyModelDataType,
    columns,
    getElectricityQuality,
    dataSource,
    loading,
    modelDataType,
  }
}

export function useWaterQualityApi() {
  const { run: getWaterDataType, data: dataType = [] } = useRequest(
    async () => {
      const res = await EnergyStatis.getWaterDataTypeApi()
      if (res.code === 200) {
        console.log(res.data)
        return res.data.map((item) => ({
          label: item.name,
          value: item.code,
          extra: item.unit,
        }))
      }
    },
    { manual: true },
  )

  const { run: getEnergyModelDataType, data: modelDataType = [] } = useRequest(
    async (params: { businessCode: string }) => {
      const res = await EnergyStatis.getEnergyModelDataTypeApi(params)
      if (res.code === 200 && res.data?.length) {
        return res.data
      }
      return []
    },
    { manual: true },
  )

  const columns = useMemo(() => {
    return [
      { key: 'deviceCode', title: '设备编码' },
      { key: 'meterName', title: '表名称' },
      ...modelDataType.map((item) => ({
        key: item.code,
        title: `${item.name} ${item.unit ? `(${item.unit})` : ''}`,
      })),
      { key: 'timePeriod', title: '时间' },
    ]
  }, [modelDataType])

  const {
    run: getWaterQuality,
    data: dataSource = [],
    loading,
  } = useRequest(
    async (params: EnergyStatis.ReqElectricityQuality) => {
      const res = await EnergyStatis.getWaterQualityApi(params)
      if (res.code === 200) {
        console.log(res.data)
        return res.data
      }
      return []
    },
    { manual: true },
  )

  return {
    getWaterDataType,
    dataType,
    getEnergyModelDataType,
    columns,
    getWaterQuality,
    dataSource,
    loading,
    modelDataType,
  }
}

export function useTimeCompareAnalysisApi() {
  const [typeId, setTypeId] = useState()
  const [timeCompareAnalysis, setTimeCompareAnalysis] = useState<any>()

  const { run: getEnergyTypeConfig } = useRequest(
    async (params: { projectId: number; typeCode: string }) => {
      const res: any = await EnergyStatis.getEnergyTypeConfigApi(params)
      if (res.code === 200) {
        if (!!res.data) {
          setTypeId(res.data)
        } else {
          setTypeId(undefined)
          message.warning('该项目下未配置该能源类型')
          setTimeCompareAnalysis({
            electricityBar: { xAxis: [] },
            electricityPie: [],
            waterBar: { xAxis: [] },
          })
        }
      } else {
        setTypeId(undefined)
        message.warning('该项目下未配置该能源类型')
        setTimeCompareAnalysis({
          electricityBar: { xAxis: [] },
          electricityPie: [],
          waterBar: { xAxis: [] },
        })
      }
    },
    { manual: true },
  )

  const pieTotal = useMemo(
    () => (data: any[], value: string) => {
      let num = 0
      data.map((item: any) => {
        num += parseFloat(item[value])
      })
      return num
    },
    [],
  )

  const { run: getTimeCompareAnalysis } = useRequest(
    async (params: EnergyStatis.ReqTimeCompareAnalysis) => {
      const res: any = await EnergyStatis.getTimeCompareAnalysisApi(params)
      if (res.code === 200) {
        const electricityBar = {
          xAxis: res?.data?.electricityAnalysisVOS?.map((item) => {
            return item.timePoint
          }),
          totalPeriodBill: res?.data?.electricityAnalysisVOS?.map((item) => {
            return item.totalPeriodBill
          }),
          peakPeriodBill: res?.data?.electricityAnalysisVOS?.map((item) => {
            return item.peakPeriodBill
          }),
          regularPeriodBill: res?.data?.electricityAnalysisVOS?.map((item) => {
            return item.regularPeriodBill
          }),
          valleyPeriodBill: res?.data?.electricityAnalysisVOS?.map((item) => {
            return item.valleyPeriodBill
          }),
        }

        const electricityPie = [
          {
            name: '峰时段',
            value: pieTotal(res?.data?.electricityAnalysisVOS, 'peakPeriodBill'),
          },
          {
            name: '平时段',
            value: pieTotal(res?.data?.electricityAnalysisVOS, 'regularPeriodBill'),
          },
          {
            name: '谷时段',
            value: pieTotal(res?.data?.electricityAnalysisVOS, 'valleyPeriodBill'),
          },
        ]

        const waterBar = {
          xAxis: res?.data?.electricityAnalysisVOS?.map((item) => {
            return item.timePoint
          }),
          totalPeriodBill: res?.data?.electricityAnalysisVOS?.map((item) => {
            return item.totalPeriodBill
          }),
          totalPeriodUsed: res?.data?.electricityAnalysisVOS?.map((item) => {
            return item.totalPeriodUsed
          }),
        }

        setTimeCompareAnalysis({
          ...res?.data,
          electricityBar,
          electricityPie,
          waterBar,
        })
      } else {
        setTimeCompareAnalysis({
          electricityBar: { xAxis: [] },
          electricityPie: [],
          waterBar: { xAxis: [] },
        })
      }
    },
    { manual: true },
  )

  return {
    getEnergyTypeConfig,
    typeId,
    getTimeCompareAnalysis,
    timeCompareAnalysis,
  }
}
