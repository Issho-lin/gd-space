/*
 * @Author: liuyue
 * @Date: 2023-03-16 14:59:01
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-11 16:57:10
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { DeviceIoc } from '@/api/integration'
import { Project } from '@/api/setting'
import { message } from 'antd'
import { mapDeviceKey } from './mapDevice'

export function useDeviceIocApi() {
  /** 实时告警记录 */
  const [warninginfoList, setWarninginfoList] = useState([])
  const fetchWarninginfoList = useCallback(async (params: { projectId: number }) => {
    try {
      const res: any = await DeviceIoc.fetchWarninginfoListApi(params)
      const { code, data } = res
      if (code === 200) {
        setWarninginfoList(data)
      }
    } catch (error) {}
  }, [])

  /** 告警态势 */
  const [statistics, setStatistics] = useState<any>()
  const [percentageList, setPercentageList] = useState<any>({})
  const fetchWarninginfoTrend = useCallback(async (params: { projectId: number; type: number }) => {
    try {
      const res: any = await DeviceIoc.fetchWarninginfoTrendApi(params)
      const { code, data } = res
      if (code === 200) {
        setPercentageList({
          XData: data?.percentageList.map((item: any) => {
            return item.warningName
          }),
          YData: data?.percentageList.map((item: any) => {
            return parseFloat(item.percentage)
          }),
        })
        setStatistics(data.statistics)
      }
    } catch (error) {}
  }, [])

  /** 总能耗分析 */
  const [yearData, setYearData] = useState<any>({})
  const [moonData, setMoonData] = useState<any>({})
  const fetchWarninginfoEnergy = useCallback(async (params: DeviceIoc.ParkingDataType) => {
    try {
      const res: any = await DeviceIoc.fetchWarninginfoEnergyApi(params)
      const { code, data } = res
      if (code === 200) {
        setYearData({
          yearXData: data?.thisYearFlow.map((item: any) => {
            return item.energyTime
          }),
          lastYearData: data?.lastYearFlow.map((item: any) => {
            return item.lastYearEnergyAmount
          }),
          thisYearData: data?.thisYearFlow.map((item: any) => {
            return item.thisYearEnergyAmount
          }),
        })

        setMoonData({
          moonXData: data?.monthFlow.map((item: any) => {
            return item.energyTime
          }),
          moonYData: data?.monthFlow.map((item: any) => {
            return item.energyAmount
          }),
        })
      }
    } catch (error) {}
  }, [])

  /** 设备异常统计 */
  const [warninginfoAbnormalData, setWarninginfoAbnormalData] = useState([
    {
      label: '告警总数',
      value: '--',
    },
    // {
    //   label: '严重',
    //   value: '--',
    // },
    // {
    //   label: '严重比率',
    //   value: '--',
    // },
  ])
  const [warninginfoAbnormalFlow, setWarninginfoAbnormalFlow] = useState<any>({})
  const fetchWarninginfoAbnormal = useCallback(async (params: DeviceIoc.WarninginfoAbnormal) => {
    try {
      const res: any = await DeviceIoc.fetchWarninginfoAbnormalApi(params)
      const { code, data } = res
      if (code === 200) {
        setWarninginfoAbnormalData([
          {
            label: '告警总数',
            value: data.warningSum,
          },
          // {
          //   label: '严重',
          //   value: data.seriousNum,
          // },
          // {
          //   label: '严重比率',
          //   value: data.seriousRate,
          // },
        ])

        setWarninginfoAbnormalFlow({
          XData: data?.flow.map((item: any) => {
            return item.energyTime
          }),
          YData: data?.flow.map((item: any) => {
            return item.energyAmount
          }),
        })
      }
    } catch (error) {}
  }, [])

  /** 今日能耗统计 */
  const [warninginfoConsumption, setWarninginfoConsumption] = useState([
    {
      label: '今日电耗(kwh)',
      value: '--',
    },
    {
      label: '今日水耗(t)',
      value: '--',
    },
    {
      label: '今日气耗(Nm³)',
      value: '--',
    },
    {
      label: '最近24小时告警',
      value: '--',
    },
  ])
  const fetchWarninginfoConsumption = useCallback(async (params: { projectId: number }) => {
    try {
      const res: any = await DeviceIoc.fetchWarninginfoConsumptionApi(params)
      const { code, data } = res
      if (code === 200) {
        setWarninginfoConsumption([
          {
            label: '今日电耗(kwh)',
            value: data.powerConsumption,
          },
          {
            label: '今日水耗(t)',
            value: data.waterConsumption,
          },
          {
            label: '今日气耗(Nm³)',
            value: data.gasConsumption,
          },
          {
            label: '最近24小时告警',
            value: data.warning,
          },
        ])
      }
    } catch (error) {}
  }, [])

  /** 设备状态统计 */
  const [warninginfoStatusCount, setWarninginfoStatusCount] = useState([
    {
      label: '离线',
      value: '--',
    },
    {
      label: '设备总数',
      value: '--',
    },
    {
      label: '故障',
      value: '--',
    },
    {
      label: '告警',
      value: '--',
    },
  ])
  const fetchWarninginfoStatusCount = useCallback(async (params: { projectId: number }) => {
    try {
      const res: any = await DeviceIoc.fetchWarninginfoStatusCountApi(params)
      const { code, data } = res
      if (code === 200) {
        setWarninginfoStatusCount([
          {
            label: '离线',
            value: data.offLine,
          },
          {
            label: '设备总数',
            value: data.total,
          },
          {
            label: '故障',
            value: data.hitch,
          },
          {
            label: '告警',
            value: data.abnormal,
          },
        ])
      }
    } catch (error) {}
  }, [])

  /** 设备类型统计 */
  const [warninginfoTypeCount, setWarninginfoTypeCount] = useState<number[]>([])
  const fetchWarninginfoTypeCount = useCallback(async (params: { projectId: number }) => {
    try {
      const res: any = await DeviceIoc.fetchWarninginfoTypeCountApi(params)
      const { code, data } = res
      if (code === 200) {
        setWarninginfoTypeCount(data)
      }
    } catch (error) {}
  }, [])
  return {
    warninginfoList,
    fetchWarninginfoList,
    statistics,
    percentageList,
    fetchWarninginfoTrend,
    yearData,
    moonData,
    fetchWarninginfoEnergy,
    warninginfoAbnormalData,
    warninginfoAbnormalFlow,
    fetchWarninginfoAbnormal,
    warninginfoConsumption,
    fetchWarninginfoConsumption,
    warninginfoStatusCount,
    fetchWarninginfoStatusCount,
    warninginfoTypeCount,
    fetchWarninginfoTypeCount,
  }
}

export function useIocMapApi() {
  const [center, setCenter] = useState<number[]>([])
  const fetchProjectDetail = useCallback(async (params: { projectId: number }) => {
    try {
      const res: any = await Project.fetchProjectDetailApi(params)
      const { code, data } = res
      if (code === 200) {
        setCenter([data.longitude, data.latitude])
        return data
      }
    } catch (error) {}
  }, [])

  const [platformDevice, setPlatformDevice] = useState<DeviceIoc.MapDeviceType[]>([])
  const [videoDevice, setVideoDevice] = useState<DeviceIoc.MapDeviceType[]>([])
  const fetchMapDevice = useCallback(async (params: { projectId: number; type: number }) => {
    try {
      const res = await DeviceIoc.fetchMapDeviceApi(params)
      const { code, data } = res
      if (code === 200) {
        if (data.platformDevice && data.platformDevice.length !== 0) {
          data.platformDevice.forEach((item: any) => {
            item.deviceCode = mapDeviceKey.includes(item.deviceCode) ? item.deviceCode : 'qt'
          })
        }
        setVideoDevice(data.videoDevice || [])
        setPlatformDevice(data.platformDevice || [])
      }
    } catch (error) {}
  }, [])

  // 获取实时运行数据
  const [deviceRunData, setDeviceRunData] = useState<any>(undefined)
  const fetchDeviceRunData = useCallback(
    async (params: DeviceIoc.FetchRunDataParams, refresh?: boolean) => {
      try {
        const res: any = await DeviceIoc.fetchDeviceRunDataApi(params)
        const { code, data } = res
        if (code === 200) {
          setDeviceRunData(
            data.deviceDataVOList?.map((item: any, index: number) => ({
              ...item,
              order: index + 1,
            })),
          )
          if (refresh) {
            message.success('数据已刷新')
          }
        }
      } catch (err) {}
    },
    [],
  )

  return {
    fetchMapDevice,
    platformDevice,
    setPlatformDevice,
    videoDevice,
    setVideoDevice,
    center,
    fetchProjectDetail,
    deviceRunData,
    setDeviceRunData,
    fetchDeviceRunData,
  }
}
