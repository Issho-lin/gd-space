/*
 * @Author: linqibin
 * @Date: 2023-02-06 15:29:11
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-17 11:19:46
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import DataList from '../security/data'
import Tabs from '../common/tabs'
import { LineChart } from '@/components/charts'
import { useCallback, useEffect, useMemo, useRef } from 'react'
import * as echarts from 'echarts/core'
import { cfz } from '@/components/charts/tool'
import { useApi } from '@/hooks'
import NoData from '../common/noData'

const tabs = [
  {
    value: 1,
    label: '今日',
  },
  {
    value: 2,
    label: '本月',
  },
]

const DeviceAbnormal: React.FC<{ projectId: any }> = ({ projectId }) => {
  const {
    DeviceIoc: { useDeviceIocApi },
  } = useApi('Integration')
  const { warninginfoAbnormalData, warninginfoAbnormalFlow, fetchWarninginfoAbnormal } =
    useDeviceIocApi()

  const timer = useRef(0)

  const fetchInfo = useCallback(
    (active) => {
      if (!projectId || !active) {
        return
      }
      fetchWarninginfoAbnormal({ projectId, timeType: active })
      if (timer.current) {
        clearInterval(timer.current)
      }
      timer.current = window.setInterval(() => {
        fetchWarninginfoAbnormal({ projectId, timeType: active })
      }, 1000 * 60)
    },
    [fetchWarninginfoAbnormal, projectId],
  )

  useEffect(() => {
    return () => {
      if (timer.current) {
        clearInterval(timer.current)
        timer.current = 0
      }
    }
  }, [])

  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
      },
      color: ['#565FE3', '#3DCDFF'],
      xAxis: [
        {
          type: 'category',
          axisLabel: {
            fontSize: cfz(12),
            color: '#FFFFFF',
            // rotate: 45,
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: 'rgba(255, 255, 255, 0.2)',
            },
          },
          axisTick: {
            show: false,
          },
          boundaryGap: false,
          data: warninginfoAbnormalFlow?.XData,
        },
      ],
      yAxis: [
        {
          type: 'value',
          name: '数量（个）',
          nameGap: cfz(25),
          nameTextStyle: {
            color: '#FFFFFF',
            fontSize: cfz(12),
            align: 'center',
          },
          axisLabel: {
            show: true,
            color: '#FFFFFF',
            fontSize: cfz(12),
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: 'rgba(255, 255, 255, 0.2)',
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: 'rgba(255, 255, 255, 0.2)',
              //   type: 'dashed',
            },
          },
        },
        {
          axisLine: {
            show: true,
            lineStyle: {
              color: 'rgba(255, 255, 255, 0.2)',
            },
          },
        },
      ],
      grid: {
        left: '8%',
        right: '8%',
        top: '25%',
        bottom: '10%',
        containLabel: true,
      },
      series: [
        {
          name: '告警数量',
          type: 'line',
          smooth: true,
          showSymbol: false,
          symbolSize: 8,
          data: warninginfoAbnormalFlow?.YData,
          lineStyle: {
            width: 1.5,
            color: '#38A4E9',
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(49, 98, 193, 1)',
              },
              {
                offset: 1,
                color: 'rgba(15, 28, 68, 0.77)',
              },
            ]),
          },
          emphasis: {
            lineStyle: {
              width: 1.5,
            },
          },
        },
      ],
    }
  }, [warninginfoAbnormalFlow])
  return (
    <>
      <Tabs data={tabs} onChange={fetchInfo} />
      <DataList data={warninginfoAbnormalData} />

      {warninginfoAbnormalFlow?.XData?.length !== 0 && (
        <LineChart option={option} height="calc(100% - 5.4vw)" />
      )}
      {warninginfoAbnormalFlow?.XData?.length === 0 && <NoData height={'calc(100% - 5.4vw)'} />}
    </>
  )
}
export default DeviceAbnormal
