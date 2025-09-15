/*
 * @Author: liuyue
 * @Date: 2022-07-21 15:41:29
 * @LastEditors: linqibin
 * @LastEditTime: 2022-08-23 11:11:22
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { AlarmManage } from '@/api/operate'
import { useApi } from '@/hooks'
import { useCallback, useState } from 'react'

// 告警列表
export function useFetchAlarmListApi() {
  const [alarmList, setAlarmList] = useState([])
  const [total, setTotal] = useState(0)
  const fetchAlarmList = useCallback(async (params: AlarmManage.AlarmListParams) => {
    try {
      const res: any = await AlarmManage.fetchAlarmListApi(params)
      const { code, data } = res
      if (code === 200) {
        setAlarmList(data.data || [])
        setTotal(data.total)
      }
    } catch (err) {}
  }, [])
  return {
    alarmList,
    total,
    fetchAlarmList,
  }
}

// 告警详情
export function useFetchAlarmDetailApi() {
  const { useLotPicApi } = useApi('ParkLot')
  const { lotPicToBase64 } = useLotPicApi()
  const [alarmDetail, setAlarmDetail] = useState<any>({})
  const fetchAlarmDetail = useCallback(
    async (params: AlarmManage.AlarmDetailParams) => {
      try {
        const res: any = await AlarmManage.fetchAlarmDetailApi(params)
        const { code, data } = res
        if (code === 200) {
          if (params.tableName === 'parking_error_inout_record') {
            setAlarmDetail({})

            const _res = await lotPicToBase64({
              inPicture: data.inPicture,
              inPicture2: data.inPicture2,
              outPicture: data.outPicture,
              outPicture2: data.outPicture2,
            })

            if (_res) {
              setAlarmDetail({
                ...data,
                inPicture: _res.inPicture,
                inPicture2: _res.inPicture2,
                outPicture: _res.outPicture,
                outPicture2: _res.outPicture2,
              })
            } else {
              setAlarmDetail(data)
            }
          } else {
            setAlarmDetail(data)
          }
        }
      } catch (err) {}
    },
    [lotPicToBase64],
  )
  return {
    alarmDetail,
    fetchAlarmDetail,
  }
}

// 处理告警
export function useUpdateAlarmApi() {
  const updateAlarm = useCallback(
    async (params: AlarmManage.UpdateAlarmParams, sucess?: () => void) => {
      try {
        const res: any = await AlarmManage.updateAlarmManagementApi(params)
        const { code } = res
        if (code === 200) {
          sucess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    updateAlarm,
  }
}

// 下拉常量
export function useFetchConstantsApi() {
  const [alarmType, setAlarmType] = useState([])
  const [sourceType, setSourceType] = useState([])
  const [handlingStatus, setHandlingStatus] = useState([])

  const fetchConstants = useCallback(async (params: AlarmManage.FetchConstantsParams) => {
    try {
      const res: any = await AlarmManage.fetchConstantsApi(params)
      const { code, data } = res
      if (code === 200) {
        const datas = data.map((item: any) => {
          return {
            value: item.code,
            label: item.name,
          }
        })
        if (params.constantsType === 'alarm_management.alarm_type_id') {
          setAlarmType(datas)
        }

        if (params.constantsType === 'alarm_management.source_type') {
          setSourceType(datas)
        }

        if (params.constantsType === 'alarm_management.handling_status') {
          setHandlingStatus(datas)
        }
      }
    } catch (err) {}
  }, [])

  return {
    alarmType,
    sourceType,
    handlingStatus,
    fetchConstants,
  }
}
