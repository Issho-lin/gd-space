/*
 * @Author: linqibin
 * @Date: 2024-07-18 10:34:58
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-10 10:10:57
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { BarChart } from '@/components/charts'
import { useEffect, useMemo, useRef } from 'react'
import { useColor } from '../../overview/mindMap/const'
import type { EChartsType } from 'echarts'
import type { ResDataType, ResElectricityQuality } from '@/api/energy/statis'
import { Empty } from '@components'

interface IP {
  themeColor?: string[]
  data: ResElectricityQuality[]
  legends: ResDataType[]
  chartType: 'bar' | 'line'
}

const Chart: React.FC<IP> = ({ themeColor = [], data, legends, chartType }) => {
  const color = useColor()

  const unit = useMemo(() => {
    const units = legends?.map((item) => item.unit)
    const uniqueUnits = [...new Set(units)]?.reverse()
    return uniqueUnits ?? []
  }, [legends])

  const xData = useMemo(() => {
    return data.map((item) => item.timePeriod)
  }, [data])

  const basicOption = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
        },
      },
      legend: {
        data: legends?.map((item) => item.name),
        right: '10%',
        top: '4%',
        // icon: chartType === 'bar' ? 'circle' : 'line',
        itemWidth: chartType === 'bar' ? 12 : 20,
        itemHeight: chartType === 'bar' ? 10 : 8,
        itemGap: 20,
        textStyle: {
          color: color.legendText,
        },
      },

      grid: {
        left: '2%',
        right: '2%',
        top: '15%',
        containLabel: true,
      },
      color: themeColor,
      xAxis: [
        {
          type: 'category',
          data: xData,
          boundaryGap: chartType === 'bar',
          axisLabel: {
            fontSize: 12,
            color: color.xAxisLabel,
            // rotate: 45,
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: color.xAxisLine,
            },
          },
          axisTick: {
            show: false,
          },
        },
      ],
      yAxis: unit?.map((item) => {
        return {
          type: 'value',
          name: '单位：' + item,
          nameTextStyle: {
            color: color.yAxisLabel,
          },
          nameGap: 25,
          axisLabel: {
            show: true,
            color: color.yAxisLabel,
            fontSize: 12,
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: color.yAxisLine,
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: color.ySplitLine,
              type: 'dashed',
            },
          },
          splitNumber: 4,
        }
      }),
      series: [],
    }
  }, [color, themeColor, xData, legends, unit, chartType])

  const barOption = useMemo(() => {
    return {
      ...basicOption,
      //   color: ['#619bf3'],
      series: legends?.map((item) => ({
        name: item.name,
        type: 'bar',
        barGap: 0,
        barWidth: 12,
        yAxisIndex: unit?.findIndex((u) => u === item.unit) || 0,
        emphasis: {
          focus: 'series',
        },
        data: data.map((d) => d[item.code]),
      })),
    }
  }, [basicOption, data, legends, unit])

  const lineOption = useMemo(() => {
    return {
      ...basicOption,
      // color: ['#7978ff'],
      series: legends?.map((item) => ({
        name: item.name,
        type: 'line',
        smooth: true,
        showSymbol: false,
        yAxisIndex: unit?.findIndex((u) => u === item.unit) || 0,
        emphasis: {
          focus: 'series',
        },
        data: data.map((d) => d[item.code]),
      })),
    }
  }, [basicOption, data, legends, unit])

  const instance = useRef<EChartsType>()

  useEffect(() => {
    if (chartType === 'bar') {
      instance.current?.setOption(barOption)
    } else {
      instance.current?.setOption(lineOption)
    }
  }, [barOption, chartType, lineOption])

  return (
    <div style={{ position: 'relative' }}>
      {data.length === 0 ? (
        <div style={{ width: '100%', height: '400px', display: 'flex' }}>
          <Empty />
        </div>
      ) : (
        <BarChart
          option={basicOption}
          height="400px"
          width="100%"
          getInstance={(e) => {
            instance.current = e
          }}
        />
      )}
    </div>
  )
}
export default Chart
