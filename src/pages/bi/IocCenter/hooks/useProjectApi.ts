/*
 * @Author: linqibin
 * @Date: 2022-06-07 10:46:08
 * @LastEditors: linqibin
 * @LastEditTime: 2022-07-04 15:52:49
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
// import { useModel } from 'umi'
import { useApi } from '@/hooks'
import { useEmitter } from './useOrgApi'
import { useUserResStore } from '@store/user'

// 项目及设备信息
export function useProjectInfo(orgType: number) {
  const curOrg = useUserResStore(state => state.curOrg)
  const { useIocProjectApi, useIocProjDeviceApi } = useApi('IOC')
  const { fetchProjectInfo, projectInfo } = useIocProjectApi()
  const { fetchDeviceStatis, deviceStatis, setDeviceStatis } = useIocProjDeviceApi()

  // 社区概览数据
  const communityData = useMemo(() => {
    return {
      regionInfo: projectInfo?.regionInfo,
      ownerNum: projectInfo?.ownerNum?.toLocaleString(),
      tenantNum: projectInfo?.tenantNum?.toLocaleString(),
      projectArea: projectInfo?.projectArea?.toLocaleString(),
      tempTotal: deviceStatis?.tempTotal?.toLocaleString(),
    }
  }, [deviceStatis, projectInfo])
  // 设备概览数据
  const deviceData = useMemo(() => {
    return {
      onLine: deviceStatis?.onLine || 0,
      offLine: deviceStatis?.offLine || 0,
      total: deviceStatis?.total || 0,
      abnormal: deviceStatis?.abnormal,
      alarm: deviceStatis?.alarm,
      payTotal: deviceStatis?.payTotal,
      onlineRate: !!deviceStatis?.total
        ? `${Number((deviceStatis.onLine / deviceStatis.total) * 100).toFixed(0)}%`
        : 0,
      offlineRate: !!deviceStatis?.total
        ? `${Number((deviceStatis.offLine / deviceStatis.total) * 100).toFixed(0)}%`
        : 0,
    }
  }, [deviceStatis])

  // 社区概览
  useEffect(() => {
    if (!curOrg.orgId || orgType !== 0) {
      return
    }
    fetchProjectInfo({
      projectId: curOrg.orgId,
    })
  }, [curOrg.orgId, fetchProjectInfo, orgType])
  // 设备概览
  useEffect(() => {
    if (!curOrg.orgId || orgType !== 0) {
      return
    }
    fetchDeviceStatis({
      projectId: curOrg.orgId,
    })
  }, [curOrg.orgId, fetchDeviceStatis, orgType])

  return {
    communityData,
    deviceData,
    projectInfo,
    deviceStatis,
    setDeviceStatis,
  }
}
// 能耗统计
export function useProjEnergy(orgType: number) {
  const curOrg = useUserResStore(state => state.curOrg)
  const { useIocProjEnergyApi, useIocOrgEnergyApi } = useApi('IOC')
  const { fetchEnergyLine, energyChart } = useIocProjEnergyApi()
  const { fetchOrgEnergyLine, orgEnergyChart } = useIocOrgEnergyApi()

  const [energyType, setEnergyType] = useState<number>(1)

  const [update] = useEmitter()

  // 异常告警时间切换
  const changeEnergyType = useCallback((active) => {
    setEnergyType(active)
  }, [])

  const energyChartData = useMemo(() => {
    if (orgType === 0) {
      return energyChart
    }
    return orgEnergyChart
  }, [energyChart, orgEnergyChart, orgType])

  useEffect(() => {
    if (!curOrg.orgId || orgType === 1 || !energyType) {
      return
    }
    if (orgType === 0) {
      fetchEnergyLine({
        projectId: curOrg.orgId,
        energyType,
      })
    } else if (orgType === 2) {
      fetchOrgEnergyLine({
        orgId: curOrg.orgId,
        energyType,
      })
    }
  }, [curOrg.orgId, energyType, fetchEnergyLine, fetchOrgEnergyLine, orgType, update])
  return {
    changeEnergyType,
    energyChartData,
  }
}
// 异常告警
export function useProjAlarm(orgType: number) {
  const curOrg = useUserResStore(state => state.curOrg)
  const { useIocProjAlarmApi } = useApi('IOC')
  const { fetchAlarm, alarmList, alarmStatis, setAlarmList, setAlarmStatis } = useIocProjAlarmApi()

  const [alarmType, setAlarmType] = useState<number>(1)

  const orgId = useRef(-1)

  // 异常告警时间切换
  const changeAlarmType = useCallback((active) => {
    setAlarmType(active)
  }, [])

  useEffect(() => {
    setAlarmType(1)
  }, [curOrg.orgId])

  // 异常告警
  useEffect(() => {
    if (!curOrg.orgId || orgType !== 0) {
      return
    }
    if (curOrg.orgId !== orgId.current && alarmType === 2) {
      return
    }
    orgId.current = curOrg.orgId
    fetchAlarm({
      projectId: curOrg.orgId,
      type: alarmType,
    })
  }, [alarmType, curOrg.orgId, fetchAlarm, orgType])

  return {
    alarmList,
    alarmStatis,
    changeAlarmType,
    setAlarmList,
    setAlarmStatis,
    alarmType,
  }
}
// 通行分析
export function useProjTraffic(orgType: number) {
  const curOrg = useUserResStore(state => state.curOrg)
  const { useIocProjTrafficApi } = useApi('IOC')
  const { fetchTrafficLine, xAxis, trafficFlow, personFlow } = useIocProjTrafficApi()
  useEffect(() => {
    if (!curOrg.orgId || orgType !== 0) {
      return
    }
    fetchTrafficLine({
      projectId: curOrg.orgId,
    })
  }, [curOrg.orgId, fetchTrafficLine, orgType])
  return {
    trafficChart: {
      xAxis,
      trafficFlow,
      personFlow,
    },
  }
}
// 项目运营收入分析
export function useProjIncome(orgType: number) {
  const curOrg = useUserResStore(state => state.curOrg)
  const { useIocProjIncomeApi } = useApi('IOC')
  const { fetchProjIncome, projIncomeLine, projIncomePie, setProjIncomeChart } =
    useIocProjIncomeApi()

  useEffect(() => {
    if (!curOrg.orgId || orgType !== 0) {
      return
    }
    fetchProjIncome({
      projectId: curOrg.orgId,
    })
  }, [curOrg.orgId, fetchProjIncome, orgType])

  return {
    projIncomeLine,
    projIncomePie,
    setProjIncomeChart,
  }
}
