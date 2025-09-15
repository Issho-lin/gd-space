/*
 * @Author: liuyue
 * @Date: 2023-02-27 15:04:08
 * @LastEditors: liuyue
 * @LastEditTime: 2023-03-09 14:28:11
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Running } from '@/api/building'
import { useCallback, useState } from 'react'

/** 总电量-饼图*/
export function useTotalStatisticsApi() {
  const [totalStatistics, setTotalStatistics] = useState([])

  const fetchTotalStatistics = useCallback(async (params: Running.fetchTotalStatisticsParams) => {
    try {
      const res: any = await Running.fetchTotalStatisticsApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotalStatistics(
          data?.map((item: any) => {
            return {
              name: item.xpos,
              value: item.flow,
            }
          }),
        )
      }
    } catch (error) {}
  }, [])

  return {
    totalStatistics,
    fetchTotalStatistics,
  }
}

/** 总电量-分时折线图*/
export function useTimeStatisticsApi() {
  const [xAxis, setXAxis] = useState<any>([])
  const [yData, setYData] = useState<any>([])
  const fetchTimeStatistics = useCallback(async (params: Running.fetchTotalStatisticsParams) => {
    try {
      const res: any = await Running.fetchTimeStatisticsApi(params)
      const { code, data } = res
      if (code === 200) {
        if (data.length === 0) {
          setXAxis([])
          setYData([])
          return
        }
        const xAry: any[] = []
        data?.[0]?.energy?.forEach((item: any) => {
          xAry.push(item.xpos)
        })
        setXAxis([...xAry])

        const yAry: any[] = []
        data?.forEach((item: any) => {
          yAry.push({
            name: item?.groupName,
            data: item?.energy.map((j: { flow: any }) => {
              return j.flow
            }),
          })
        })
        setYData([...yAry])
      }
    } catch (error) {}
  }, [])

  return {
    xAxis,
    yData,
    fetchTimeStatistics,
  }
}

/** 分电量-饼图 */
export function useDeviceGroupApi() {
  const [deviceGroup, setDeviceGroup] = useState([])

  const fetchDeviceGroup = useCallback(async (params: Running.fetchDeviceGroupParams) => {
    try {
      const res: any = await Running.fetchDeviceGroupApi(params)
      const { code, data } = res
      if (code === 200) {
        setDeviceGroup(
          data?.map((item: any) => {
            return {
              name: item.xpos,
              value: item.flow,
            }
          }),
        )
      }
    } catch (error) {}
  }, [])

  return {
    deviceGroup,
    fetchDeviceGroup,
  }
}

/** 分电量-设备分时统计 */
export function useDeviceTimeStatisticsApi() {
  const [xAxis, setXAxis] = useState<any>([])
  const [yData, setYData] = useState<any>([])

  const fetchDeviceTimeStatistics = useCallback(
    async (params: Running.fetchDeviceTimeStatisticsParams) => {
      try {
        const res: any = await Running.fetchDeviceTimeStatisticsApi(params)
        const { code, data } = res
        if (code === 200) {
          if (data.length === 0) {
            setXAxis([])
            setYData([])
            return
          }
          const xAry: any[] = []
          data?.[0]?.energy?.forEach((item: any) => {
            xAry.push(item.xpos)
          })
          setXAxis([...xAry])

          const yAry: any[] = []
          data?.forEach((item: any) => {
            yAry.push({
              name: item?.groupName,
              data: item?.energy.map((j: { flow: any }) => {
                return j.flow
              }),
            })
          })
          setYData([...yAry])
        }
      } catch (error) {}
    },
    [],
  )

  return {
    xAxis,
    yData,
    fetchDeviceTimeStatistics,
  }
}
