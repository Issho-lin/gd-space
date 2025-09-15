/*
 * @Author: linqibin
 * @Date: 2022-06-06 14:20:09
 * @LastEditors: liuyue
 * @LastEditTime: 2023-03-28 15:54:40
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { IOC } from '@/api/bi'
import { Project } from '@/api/setting'
import { useCallback, useState } from 'react'

// 社区概况统计-项目
export function useIocProjectApi() {
  const [projectInfo, setProjectInfo] = useState<IOC.ProjectInfoType>()
  const fetchProjectInfo = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await IOC.fetchProjectInfoApi(params)
      const { code, data } = res
      if (code === 200) {
        // console.log(data)
        setProjectInfo(data)
      }
    } catch (err) {}
  }, [])

  return {
    fetchProjectInfo,
    projectInfo,
  }
}
// 设备概况统计-项目
export function useIocProjDeviceApi() {
  const [deviceStatis, setDeviceStatis] = useState<IOC.ProjDeviceStatisType>()
  const fetchDeviceStatis = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await IOC.fetchProjDeviceStatisApi(params)
      const { code, data } = res
      if (code === 200) {
        // console.log(data)
        setDeviceStatis(data)
      }
    } catch (err) {}
  }, [])
  return {
    fetchDeviceStatis,
    deviceStatis,
    setDeviceStatis,
  }
}
// 异常告警-项目
export function useIocProjAlarmApi() {
  const [alarmStatis, setAlarmStatis] = useState<IOC.ProjAlarmStatisType>()
  const [alarmList, setAlarmList] = useState<IOC.ProjAlarmListType[]>([])

  const fetchAlarm = useCallback(async (params: IOC.FetchProjAlarmParams) => {
    try {
      const res = await IOC.fetchProjAlarmApi(params)
      const { code, data } = res
      if (code === 200) {
        console.log(data)
        setAlarmStatis({
          doSum: data.doSum,
          unDoSum: data.unDoSum,
          eventSum: data.eventSum,
        })
        setAlarmList(data.security)
      }
    } catch (err) {}
  }, [])
  return {
    fetchAlarm,
    alarmList,
    alarmStatis,
    setAlarmList,
    setAlarmStatis,
  }
}
// 能耗统计-项目
export function useIocProjEnergyApi() {
  const [xAxis, setXAxis] = useState<string[]>([])
  const [yAxis, setYAxis] = useState<number[]>([])
  const [warningUsage, setWarningUsage] = useState(0)

  const fetchEnergyLine = useCallback(async (params: IOC.FetchProjEnergyParams) => {
    try {
      const res = await IOC.fetchProjEnergyLineApi(params)
      const { code, data } = res
      if (code === 200) {
        setXAxis(data.flowList?.map((item) => item.xpos))
        setYAxis(data.flowList?.map((item) => item.flow))
        setWarningUsage(data.warningUsage)
      }
    } catch (err) {}
  }, [])
  return {
    fetchEnergyLine,
    energyChart: {
      xAxis,
      yAxis,
      max: warningUsage,
    },
  }
}

// 能耗统计-集团片区
export function useIocOrgEnergyApi() {
  const [xAxis, setXAxis] = useState<string[]>([])
  const [yAxis, setYAxis] = useState<number[]>([])

  const fetchOrgEnergyLine = useCallback(async (params: IOC.FetchOrgEnergyParams) => {
    try {
      const res = await IOC.fetchOrgEnergyLineApi(params)
      const { code, data } = res
      if (code === 200) {
        setXAxis(data.map((item) => item.xpos))
        setYAxis(data.map((item) => item.flow))
      }
    } catch (err) {}
  }, [])
  return {
    fetchOrgEnergyLine,
    orgEnergyChart: {
      xAxis,
      yAxis,
      max: 0,
    },
  }
}

// 通行分析-项目
export function useIocProjTrafficApi() {
  const [xAxis, setXAxis] = useState<string[]>([])
  const [personFlow, setPersonFlow] = useState<number[]>([])
  const [trafficFlow, setTrafficFlow] = useState<number[]>([])
  const fetchTrafficLine = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await IOC.fetchProjTrafficLineApi(params)
      const { code, data } = res
      if (code === 200) {
        setXAxis(data.personFlow?.map((item) => item.xpos))
        setPersonFlow(data.personFlow?.map((item) => item.flow))
        setTrafficFlow(data.trafficFlow?.map((item) => item.flow))
      }
    } catch (err) {}
  }, [])
  return {
    fetchTrafficLine,
    xAxis,
    personFlow,
    trafficFlow,
  }
}

// 集团组织概况及其项目数据
export function useIocOrgInfoApi() {
  const [projectList, setProjectList] = useState([])
  const [orgList, setOrgList] = useState()
  const [projectSum, setProjectSum] = useState(0)
  const [clientSum, setClientSum] = useState(0)
  const fetchIocOrgInfo = useCallback(async (params: { orgId: number }) => {
    try {
      const res: any = await IOC.fetchIocOrgInfoApi(params)
      const { code, data } = res
      if (code === 200) {
        setProjectList(data.projectList)
        setOrgList(data.orgList)
        setProjectSum(data.projectSum)
        setClientSum(data.clientSum)
      }
    } catch (err) {
      setProjectList([])
    }
  }, [])
  return {
    fetchIocOrgInfo,
    projectList,
    orgList,
    projectSum,
    clientSum,
  }
}

// 集团异常记录
export function useIocAbnormalListApi() {
  const [abnormalList, setAbnormalList] = useState([])
  const fetchIocAbnormalList = useCallback(async (params: { orgId: number; type: number }) => {
    try {
      const res: any = await IOC.fetchIocAbnormalListApi(params)
      const { code, data } = res
      if (code === 200) {
        setAbnormalList(data || [])
      }
    } catch (err) {}
  }, [])
  return {
    fetchIocAbnormalList,
    abnormalList,
    setAbnormalList,
  }
}

// 设备概况-集团
export function useIocOrgDeviceApi() {
  const [orgDeviceStatis, setOrgDeviceStatis] = useState<IOC.OrgDeviceStatisType>()
  const [orgDevicePer, setOrgDevicePer] = useState<IOC.OrgDevicePerType[]>([])
  const fetchOrgDeviceInfo = useCallback(async (params: { orgId: number }) => {
    try {
      const res = await IOC.fetchOrgDeviceInfoApi(params)
      const { code, data } = res
      if (code === 200) {
        setOrgDeviceStatis(data.statistics)
        setOrgDevicePer(data.percentageList)
      }
    } catch (err) {}
  }, [])
  return {
    fetchOrgDeviceInfo,
    orgDevicePer,
    setOrgDevicePer,
    orgDeviceStatis,
    setOrgDeviceStatis,
  }
}

// 异常告警-集团
export function useIocOrgAlarmApi() {
  const [orgAlarmStatis, setOrgAlarmStatis] = useState<IOC.OrgAlarmStatisType>()
  const [orgAlarmList, setOrgAlarmList] = useState<IOC.OrgAlarmListType[]>([])
  const fetchOrgAlarm = useCallback(async (params: IOC.FetchOrgAlarmParams) => {
    try {
      const res = await IOC.fetchOrgAlarmApi(params)
      const { code, data } = res
      if (code === 200) {
        setOrgAlarmStatis(data.abnormalVO)
        setOrgAlarmList(data.orgAbnormalList)
      }
    } catch (err) {}
  }, [])
  return {
    fetchOrgAlarm,
    orgAlarmList,
    orgAlarmStatis,
    setOrgAlarmStatis,
    setOrgAlarmList,
  }
}

// 重点关注视频
export function useFocusDeviceApi() {
  const [focusDevice, setFocusDevice] = useState<any[]>([])
  const fetchFocusDevice = useCallback(async (params: { projectId: number }) => {
    try {
      const res: any = await IOC.fetchFocusDeviceApi(params)
      const { code, data } = res
      if (code === 200) {
        setFocusDevice(data || [])
      }
    } catch (err) {}
  }, [])
  return {
    fetchFocusDevice,
    focusDevice,
    setFocusDevice,
  }
}

export const getSW = (list: any) => {
  let south: number | null = null
  let west: number | null = null
  for (const item of list) {
    if ((west && item.longitude < west) || !west) {
      west = item.longitude - 0.7
    }
    if ((south && item.latitude < south) || !south) {
      south = item.latitude - 0.7
    }
  }
  return [west, south]
}

export const getNE = (list: any) => {
  let north = null
  let east = null
  for (const item of list) {
    if ((east && item.longitude > east) || !east) {
      east = item.longitude + 0.7
    }
    if ((north && item.latitude > north) || !north) {
      north = item.latitude + 0.7
    }
  }

  return [east, north]
}

// 地图点位设备
export function useMapDeviceApi() {
  const [videoDevice, setVideoDevice] = useState([])
  const [platformDevice, setPlatformDevice] = useState([])
  const [center, setCenter] = useState<any>([])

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

  const fetchMapDevice = useCallback(async (params: { projectId: number }) => {
    try {
      const res: any = await IOC.fetchMapDeviceApi(params)
      const { code, data } = res
      if (code === 200) {
        if (data.platformDevice && data.platformDevice.length !== 0) {
          data.platformDevice.forEach((item: any) => {
            item.deviceCode = item.deviceCode || 'qt'
          })
        }
        setVideoDevice(data.videoDevice || [])
        setPlatformDevice(data.platformDevice || [])
      }
    } catch (err) {}
  }, [])
  return {
    fetchMapDevice,
    videoDevice,
    platformDevice,
    center,
    setVideoDevice,
    setPlatformDevice,
    fetchProjectDetail,
  }
}

// 人行趋势
export function useIocOrgPersonFlowApi() {
  const [xAxis, setXAxis] = useState<string[]>([])
  const [yAxis, setYAxis] = useState<number[]>([])
  const fetchPersonFlow = useCallback(async (params: { orgId: number; type: number }) => {
    try {
      const res = await IOC.fetchOrgPersonFlowApi(params)
      const { code, data } = res
      if (code === 200) {
        setXAxis(data.map((item) => item.xpos))
        setYAxis(data.map((item) => item.flow))
      }
    } catch (err) {}
  }, [])
  return {
    fetchPersonFlow,
    xAxis,
    yAxis,
  }
}
// 车行趋势
export function useIocOrgCarFlowApi() {
  const [xAxis, setXAxis] = useState<string[]>([])
  const [inFlow, setInFlow] = useState<number[]>([])
  const [outFlow, setOutFlow] = useState<number[]>([])
  const fetchOrgCarFlow = useCallback(async (params: { orgId: number; type: number }) => {
    try {
      const res = await IOC.fetchOrgCarFlowApi(params)
      const { code, data } = res
      if (code === 200) {
        setXAxis(data.inFlow?.map((item) => item.xpos))
        setInFlow(data.inFlow?.map((item) => item.flow))
        setOutFlow(data.outFlow?.map((item) => item.flow))
      }
    } catch (err) {}
  }, [])
  return {
    fetchOrgCarFlow,
    xAxis,
    inFlow,
    outFlow,
  }
}

// 运营收入分析
export function useIocIncomeApi() {
  const [total, setTotal] = useState(0)
  const [incomePie, setIncomePie] = useState<IOC.IncomePieType>({
    parkingIncome: 0,
    otherIncome: 0,
  })
  const [xAxis, setXAxis] = useState<string[]>([])
  const [yAxis, setYAxis] = useState<number[]>([])

  const fetchIncome = useCallback(async (params: { orgId: number }) => {
    try {
      const res = await IOC.fetchIncomeApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setIncomePie({
          parkingIncome: data.parkingIncome,
          otherIncome: data.otherIncome,
        })
        setXAxis(data.flowList?.map((item) => item.payTime))
        setYAxis(data.flowList?.map((item) => item.cashAmount))
      }
    } catch (err) {}
  }, [])
  return {
    fetchIncome,
    total,
    setTotal,
    incomePie,
    incomeLine: {
      xAxis,
      yAxis,
    },
  }
}

// 运营收入分析-项目
export function useIocProjIncomeApi() {
  const [projIncomePie, setProjIncomePie] = useState<IOC.IncomePieType>({
    parkingIncome: 0,
    otherIncome: 0,
  })
  const [xAxis, setXAxis] = useState<string[]>([])
  const [yAxis, setYAxis] = useState<number[]>([])

  const setProjIncomeChart = useCallback((data: IOC.ProjIncomeType) => {
    setProjIncomePie({
      parkingIncome: data.parkingAmount,
      otherIncome: data.otherAmount,
    })
    setXAxis(data.flowList.map((item) => item.payTime))
    setYAxis(data.flowList.map((item) => item.cashAmount))
  }, [])

  const fetchProjIncome = useCallback(
    async (params: { projectId: number }) => {
      try {
        const res = await IOC.fetchProjIncomeApi(params)
        const { code, data } = res
        if (code === 200) {
          setProjIncomeChart(data)
        }
      } catch (err) {}
    },
    [setProjIncomeChart],
  )

  return {
    projIncomePie,
    projIncomeLine: {
      xAxis,
      yAxis,
    },
    fetchProjIncome,
    setProjIncomeChart,
  }
}
