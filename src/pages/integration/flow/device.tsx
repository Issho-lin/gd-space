/*
 * @Author: linqibin
 * @Date: 2023-01-06 17:54:23
 * @LastEditors: linqibin
 * @LastEditTime: 2023-11-07 11:45:23
 * @Description: 集成系统-客流统计-进出口设备统计
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { BarChart } from '@/components/charts'
import * as echarts from 'echarts/core'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Tabs from './tabs'
import { useApi, useResize } from '@/hooks'
// import { randomNumArr } from '@/utils/uuid'
import { DataZoomInsideComponent } from 'echarts/components'
import type { EChartsType } from 'echarts'

echarts.use([DataZoomInsideComponent])

const Device: React.FC = () => {
  const {
    Flow: { useDeviceFlowApi },
  } = useApi('Integration')
  const { fetchDeviceFlow } = useDeviceFlowApi()

  const [size] = useResize()

  const instance = useRef<EChartsType>()

  const [active, setActive] = useState(0)

  useEffect(() => {
    fetchDeviceFlow({ type: active })
  }, [active, fetchDeviceFlow])

  const barWidth = useMemo(() => {
    return innerWidth <= 1440 && active === 2 ? 4 : 20
  }, [active])

  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
        textStyle: {
          align: 'left',
        },
        formatter: '{b}<br />客流：<span style="color: #EA5532;font-weight: 600;">{c}人次</span>',
      },
      xAxis: [
        {
          type: 'category',
          axisLabel: {
            fontSize: 12,
            color: '#A2A2A2',
            interval: 0,
            rotate: size < 1360 ? 45 : 0,
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: 'rgba(103, 160, 255, 0.48)',
            },
          },
          axisTick: {
            show: false,
          },
          // data: deviceFlow.xAxis,
          data: [],
          // data: new Array(20).fill(0).map((_, idx) => idx)
        },
      ],
      yAxis: [
        {
          type: 'value',
          name: '单位：人次',
          nameGap: 25,
          nameTextStyle: {
            color: '#666666',
            fontSize: 12,
            align: 'right',
          },
          min: 5,
          axisLabel: {
            show: true,
            color: '#A2A2A2',
            fontSize: 12,
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: 'rgba(103, 160, 255, 0.48)',
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: 'rgba(103, 160, 255, 0.48)',
              type: 'dashed',
            },
          },
        },
      ],
      grid: {
        left: '10%',
        right: '10%',
        top: '18%',
        bottom: size < 1360 ? 0 : '10%',
        containLabel: true,
      },
      dataZoom: [
        {
          type: 'inside',
          start: 0,
          // end: (7 / deviceFlow.xAxis.length) * 100,
          // zoomLock: deviceFlow.xAxis.length < 9,
          // end: 7 / 20 * 100
        },
      ],
      series: [
        {
          name: '客流',
          type: 'bar',
          barMaxWidth: barWidth,
          data: [],
          // data: randomNumArr(0, 100, 20),
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: '#8A83ED',
              },
              {
                offset: 1,
                color: '#4F92FA',
              },
            ]),
            borderRadius: [10, 10, 0, 0],
          },
        },
      ],
    }
  }, [barWidth, size])

  const getInstance = useCallback((ins) => {
    instance.current = ins
  }, [])

  useEffect(() => {
    instance.current?.on('datazoom', (params) => {
      console.log(params)
    })
  }, [])
  return (
    <>
      <Tabs onChange={setActive} />
      <BarChart option={option} height="92%" getInstance={getInstance} />
    </>
  )
}

export default Device
