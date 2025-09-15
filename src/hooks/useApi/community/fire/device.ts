/*
 * @Author: linqibin
 * @Date: 2022-12-20 09:34:34
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 16:08:16
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { FireDevice } from '@/api/community'
import { useCallback, useMemo, useState } from 'react'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'

export function useFireDeviceApi() {
  /** 设备统计 */
  const [statis, setStatis] = useState<FireDevice.DeviceStatisType>({
    allNum: '--',
    alarmNum: '--',
    alarmRate: '--',
    brokenNum: '--',
    brokenRate: '--',
    loseNum: '--',
    loseRate: '--',
    normalNum: '--',
    normalRate: '--',
  })
  const deviceStatis = useMemo(() => {
    return [
      {
        label: '设备总数',
        value: statis.allNum,
      },
      {
        label: '报警设备总数',
        value: statis.alarmNum,
      },
      {
        label: '报警设备所占比例',
        value: statis.alarmRate,
      },
      {
        label: '故障设备总数',
        value: statis.brokenNum,
      },
      {
        label: '故障设备所占比例',
        value: statis.brokenRate,
      },
      {
        label: '失联设备总数',
        value: statis.loseNum,
      },
      {
        label: '失联设备所占比例',
        value: statis.loseRate,
      },
      {
        label: '正常设备总数',
        value: statis.normalNum,
      },
      {
        label: '正常设备所占比例',
        value: statis.normalRate,
      },
    ]
  }, [statis])
  const { run: getFireDeviceStatis, loading: statisLoading } = useRequest(async (params: { projectId: number }) => {
    try {
      const res = await FireDevice.getDeviceStatisApi(params)
      const { code, data } = res
      if (code === 200) {
        setStatis(data)
      }
    } catch (err) {}
  }, { manual: true })

  /** 设备列表 */
  const [deviceList, setDeviceList] = useState<FireDevice.FireDeviceType[]>([])
  const [total, setTotal] = useState(0)
  const { run: fetchFireDeviceList, loading } = useRequest(async (params: FireDevice.FetchDeviceParams) => {
    try {
      const res = await FireDevice.fetchDeviceListApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setDeviceList(
          data.data.map((item) => ({
            ...item,
            location: item.buildingName + item.drawingName + item.location,
          })),
        )
      }
    } catch (err) {}
  }, { manual: true })

  /** 导出 */
  const { run: dispatchExportDeviceList, loading: exportLoading } = useRequest(async (params: FireDevice.SearchDeviceParams) => {
    try {
      const res = await (<any>FireDevice.exportDeviceListApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (err) {}
  }, { manual: true })

  return {
    deviceStatis,
    getFireDeviceStatis,
    statisLoading,
    total,
    deviceList,
    fetchFireDeviceList,
    loading,
    dispatchExportDeviceList,
    exportLoading
  }
}

export function useFireWarningApi() {
  const [warningList, setWarningList] = useState<FireDevice.DeviceWarningType[]>([])
  const [warningTotal, setWarningTotal] = useState(0)
  const fetchDeviceWarning = useCallback(async (params: FireDevice.FetchWarningParams) => {
    try {
      const res = await FireDevice.fetchDeviceWarningApi(params)
      const { code, data } = res
      if (code === 200) {
        setWarningList(data.data)
        setWarningTotal(data.total)
      }
    } catch (err) {}
  }, [])
  return {
    fetchDeviceWarning,
    warningList,
    warningTotal,
  }
}
