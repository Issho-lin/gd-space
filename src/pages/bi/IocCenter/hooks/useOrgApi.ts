/*
 * @Author: linqibin
 * @Date: 2022-06-08 09:42:03
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-30 17:32:42
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { useApi } from '@/hooks'
import { useUserResStore } from '@store/user'

export function useEmitter() {
  const [update, forceupdate] = useReducer((x) => (x + 1) % 2, 0)
  useEffect(() => {
    window.emitter.on('iocORG', (flag) => {
      console.log(flag, '*******')
      forceupdate()
    })
  }, [])
  return [update]
}

export function useOrgDevice(orgType: number) {
  const curOrg = useUserResStore(state => state.curOrg)
  const { useIocOrgDeviceApi } = useApi('IOC')
  const { fetchOrgDeviceInfo, orgDeviceStatis, orgDevicePer, ...rest } = useIocOrgDeviceApi()

  const [update] = useEmitter()

  const orgDeviceData = useMemo(() => {
    return {
      onLine: orgDeviceStatis?.onLine || 0,
      offLine: orgDeviceStatis?.offLine || 0,
      total: orgDeviceStatis?.total || 0,
      onlineRate: !!orgDeviceStatis?.total
        ? `${Number((orgDeviceStatis.onLine / orgDeviceStatis.total) * 100).toFixed(0)}%`
        : 0,
      offlineRate: !!orgDeviceStatis?.total
        ? `${Number((orgDeviceStatis.offLine / orgDeviceStatis.total) * 100).toFixed(0)}%`
        : 0,
    }
  }, [orgDeviceStatis])

  const orgDevicePie = useMemo(() => {
    if (!orgDevicePer) {
      return []
    }
    const all = orgDevicePer
      .sort((a, b) => b.total - a.total)
      .map((item) => ({
        name: item.subCategoryName,
        value: item.total,
        percent: item.percentage,
      }))
    if (orgDevicePer.length > 5) {
      const left = all.slice(0, 4)
      const right = all.slice(4)
      console.log(right)
      const others = {
        name: '其他',
        value: right.reduce((a, b) => a + b.value, 0),
        percent: right.reduce((a, b) => a + b.percent * 100, 0) / 100,
      }
      return [...left, others]
    }
    return all
  }, [orgDevicePer])

  useEffect(() => {
    if (!curOrg.orgId || orgType === 0) {
      return
    }
    fetchOrgDeviceInfo({
      orgId: curOrg.orgId,
    })
  }, [curOrg.orgId, fetchOrgDeviceInfo, orgType, update])

  return {
    orgDevicePie,
    orgDeviceData,
    ...rest,
  }
}

export function useOrgAlarm(orgType: number) {
  const curOrg = useUserResStore(state => state.curOrg)
  const { useIocOrgAlarmApi } = useApi('IOC')
  const { fetchOrgAlarm, orgAlarmStatis, orgAlarmList, ...rest } = useIocOrgAlarmApi()

  const [alarmType, setAlarmType] = useState<number>(1)

  const orgId = useRef(-1)

  const [update] = useEmitter()

  // 异常告警时间切换
  const changeOrgAlarmType = useCallback((active) => {
    setAlarmType(active)
  }, [])

  useEffect(() => {
    setAlarmType(1)
  }, [curOrg.orgId])

  useEffect(() => {
    if (!curOrg.orgId || orgType === 0 || !alarmType) {
      return
    }
    if (curOrg.orgId !== orgId.current && alarmType === 2) {
      return
    }
    orgId.current = curOrg.orgId
    fetchOrgAlarm({
      orgId: curOrg.orgId,
      type: alarmType,
    })
  }, [alarmType, curOrg.orgId, fetchOrgAlarm, orgType, update])
  return {
    changeOrgAlarmType,
    orgAlarmStatis,
    orgAlarmChart: {
      xAxis: orgAlarmList?.map((item) => item.orgName),
      yAxis: orgAlarmList?.map((item) => item.total),
    },
    orgAlarmType: alarmType,
    ...rest,
  }
}

export function useOrgPersonFlow(orgType: number) {
  const curOrg = useUserResStore(state => state.curOrg)
  const { useIocOrgPersonFlowApi } = useApi('IOC')
  const { fetchPersonFlow, xAxis, yAxis } = useIocOrgPersonFlowApi()

  const orgId = useRef(-1)

  const [accessType, setAccessType] = useState<number>(0)

  const changeAccessType = useCallback((active) => {
    setAccessType(active)
  }, [])

  const [update] = useEmitter()

  useEffect(() => {
    setAccessType(0)
  }, [curOrg.orgId])

  useEffect(() => {
    if (!curOrg.orgId || orgType === 0) {
      return
    }
    if (curOrg.orgId !== orgId.current && accessType === 1) {
      return
    }
    orgId.current = curOrg.orgId
    fetchPersonFlow({
      orgId: curOrg.orgId,
      type: accessType,
    })
  }, [accessType, curOrg.orgId, fetchPersonFlow, orgType, update])
  return {
    personFlowChart: {
      xAxis,
      yAxis,
    },
    changeAccessType,
    accessType,
  }
}

export function useOrgCarFlow(orgType: number) {
  const curOrg = useUserResStore(state => state.curOrg)
  const { useIocOrgCarFlowApi } = useApi('IOC')
  const { fetchOrgCarFlow, xAxis, inFlow, outFlow } = useIocOrgCarFlowApi()

  const [carType, setCarType] = useState<number>(0)

  const [update] = useEmitter()

  const orgId = useRef(-1)

  const changeCarType = useCallback((active) => {
    setCarType(active)
  }, [])

  useEffect(() => {
    setCarType(0)
  }, [curOrg.orgId])

  useEffect(() => {
    if (!curOrg.orgId || orgType === 0) {
      return
    }
    if (curOrg.orgId !== orgId.current && carType === 1) {
      return
    }
    orgId.current = curOrg.orgId
    fetchOrgCarFlow({
      orgId: curOrg.orgId,
      type: carType,
    })
  }, [carType, curOrg.orgId, fetchOrgCarFlow, orgType, update])

  return {
    carFlowChart: {
      xAxis,
      inFlow,
      outFlow,
    },
    changeCarType,
    carType,
  }
}

export function useIncome(orgType: number) {
  const curOrg = useUserResStore(state => state.curOrg)
  const { useIocIncomeApi } = useApi('IOC')
  const { fetchIncome, incomeLine, total, incomePie, setTotal } = useIocIncomeApi()

  const [update] = useEmitter()

  useEffect(() => {
    if (!curOrg.orgId || orgType === 0) {
      return
    }
    fetchIncome({
      orgId: curOrg.orgId,
    })
  }, [curOrg.orgId, fetchIncome, orgType, update])
  return {
    incomeTotal: total,
    incomePie,
    incomeLine,
    setIncomeTotal: setTotal,
  }
}
