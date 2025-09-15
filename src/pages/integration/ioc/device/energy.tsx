/*
 * @Author: linqibin
 * @Date: 2023-02-28 17:51:41
 * @LastEditors: liuyue
 * @LastEditTime: 2024-09-27 16:09:09
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Tabs from '../common/tabs'
import { BarChart, LineChart } from '@/components/charts'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import * as echarts from 'echarts/core'
import { cfz } from '@/components/charts/tool'
import Divider from './divider'
import { useApi } from '@/hooks'
import NoData from '../common/noData'

const tabs = [
  {
    value: 'water_meter',
    label: '水',
  },
  {
    value: 'power_meter',
    label: '电',
  },
  {
    value: 'gas_meter',
    label: '气',
  },
]

const yearUnit = {
  water_meter: '用水量（t）',
  power_meter: '用电量（kwh）',
  gas_meter: '用气量（Nm³）',
}

const unit = {
  water_meter: '（t）',
  power_meter: '（kwh）',
  gas_meter: '（Nm³）',
}

const Energy: React.FC<{ projectId: any }> = ({ projectId }) => {
  const {
    DeviceIoc: { useDeviceIocApi },
  } = useApi('Integration')
  const { yearData, moonData, fetchWarninginfoEnergy } = useDeviceIocApi()

  const timer = useRef(0)

  const [type, setType] = useState('water_meter')

  const fetchInfo = useCallback(
    (active) => {
      if (!projectId || !active) {
        return
      }
      setType(active)
      fetchWarninginfoEnergy({ projectId, energyType: active })
      if (timer.current) {
        clearInterval(timer.current)
      }
      timer.current = window.setInterval(() => {
        fetchWarninginfoEnergy({ projectId, energyType: active })
      }, 1000 * 60)
    },
    [fetchWarninginfoEnergy, projectId],
  )

  useEffect(() => {
    return () => {
      if (timer.current) {
        clearInterval(timer.current)
        timer.current = 0
      }
    }
  }, [])

  const barOption = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
      },
      legend: {
        textStyle: {
          color: '#FFFFFF',
          padding: [0, 5, 0, 0],
          fontSize: cfz(12),
        },
        right: '3%',
        top: '6%',
        itemWidth: cfz(6),
        itemHeight: cfz(6),
        data: ['去年', '今年'],
        icon: 'circle',
      },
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
          // boundaryGap: false,
          data: yearData.yearXData,
        },
      ],
      yAxis: [
        {
          type: 'value',
          name: yearUnit[type],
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
              color: '#2B344C',
            },
          },
        },
      ],
      grid: {
        left: '8%',
        right: '8%',
        top: '22%',
        bottom: '6%',
        containLabel: true,
      },
      series: [
        {
          name: '去年',
          type: 'bar',
          barWidth: 8,
          data: yearData.lastYearData,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: '#3984F9',
              },
              {
                offset: 1,
                color: '#6648FF',
              },
            ]),
            borderRadius: [5, 5, 0, 0],
          },
        },
        {
          name: '今年',
          type: 'bar',
          barWidth: 8,
          data: yearData.thisYearData,
          itemStyle: {
            color: '#1A9FEE',
            borderRadius: [5, 5, 0, 0],
          },
        },
      ],
    }
  }, [type, yearData.lastYearData, yearData.thisYearData, yearData.yearXData])

  useEffect(() => {
    console.log(yearData, moonData)
  }, [yearData, moonData])

  const lineOption = useMemo(() => {
    return {
      title: {
        text: '本月能耗趋势',
        x: '4%',
        y: '5%',
        textStyle: {
          //标题文字设置
          fontSize: cfz(12),
          color: '#FFFFFF',
        },
      },
      tooltip: {
        trigger: 'axis',
      },
      color: ['#565FE3', '#3DCDFF'],
      legend: {
        textStyle: {
          color: '#FFFFFF',
          padding: [0, 5, 0, 0],
          fontSize: cfz(12),
        },
        right: '3%',
        top: '15%',
        itemWidth: cfz(6),
        itemHeight: cfz(6),
        icon: 'circle',
        data: [
          {
            name: '能耗',
            itemStyle: {
              color: '#624EFF',
            },
          },
          // {
          //   name: '预警值',
          //   itemStyle: {
          //     color: '#1A9FEE',
          //   },
          // },
        ],
      },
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
          data: moonData.moonXData,
        },
      ],
      yAxis: [
        {
          type: 'value',
          name: `能耗${unit[type]}`,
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
              color: '#2B344C',
            },
          },
        },
      ],
      grid: {
        left: '8%',
        right: '8%',
        top: '30%',
        bottom: '10%',
        containLabel: true,
      },
      series: [
        {
          name: '能耗',
          type: 'line',
          smooth: true,
          showSymbol: false,
          symbolSize: 8,
          data: moonData.moonYData,
          lineStyle: {
            width: 1.5,
            color: '#624EFF',
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(73, 90, 203, 0.73)',
              },
              {
                offset: 1,
                color: 'rgba(15, 20, 56, 0.67)',
              },
            ]),
          },
          itemStyle: {
            color: '#3AA9F0',
          },
          emphasis: {
            lineStyle: {
              width: 1.5,
            },
          },
        },
        // {
        //   name: '预警值',
        //   type: 'line',
        //   smooth: true,
        //   symbolSize: 0,
        //   data: randomNumArr(22, 22, 11),
        //   lineStyle: {
        //     width: 1.5,
        //     type: 'dashed',
        //     color: '#1A9FEE',
        //   },
        //   emphasis: {
        //     lineStyle: {
        //       width: 1.5,
        //       type: 'dashed',
        //     },
        //   },
        //   // areaStyle: {
        //   //   color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        //   //     {
        //   //       offset: 0,
        //   //       color: 'rgba(61, 205, 255, 0.73)',
        //   //     },
        //   //     {
        //   //       offset: 1,
        //   //       color: 'rgba(15, 20, 56, 0.67)',
        //   //     },
        //   //   ]),
        //   // },
        // },
      ],
    }
  }, [moonData.moonXData, moonData.moonYData, type])
  return (
    <>
      <Tabs data={tabs} onChange={fetchInfo} />

      {yearData?.yearXData?.length !== 0 && (
        <BarChart option={barOption} height="calc(50% - 1.04vw)" />
      )}
      {yearData?.yearXData?.length === 0 && <NoData height={'calc(50% - 1.04vw)'} />}
      <Divider />

      {moonData?.moonXData?.length !== 0 && (
        <LineChart option={lineOption} height="calc(50% - 1.04vw)" />
      )}
      {moonData?.moonXData?.length === 0 && <NoData height={'calc(50% - 1.04vw)'} />}
    </>
  )
}
export default Energy
