/*
 * @Author: linqibin
 * @Date: 2024-07-18 10:34:58
 * @LastEditors: linqibin
 * @LastEditTime: 2025-01-08 08:43:50
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { BarChart } from '@/components/charts'
import { useEffect, useMemo, useRef } from 'react'
import { useColor } from '../../overview/mindMap/const'
import type { EChartsType } from 'echarts'
import type { ResEnergyTrend } from '@/api/energy/trend'
import { Empty } from '@components'

interface IP {
  data: ResEnergyTrend[]
  unit: string
  timeDimension: string
}

const Chart: React.FC<IP> = ({ data, unit, timeDimension }) => {
  const color = useColor()

  const xData = useMemo(() => {
    return data.map((item) => item.trendTime)
  }, [data])

  const yesterday = useMemo(() => {
    return data.map((item) => item.lastEnergy) ?? []
  }, [data])

  const today = useMemo(() => {
    return data.map((item) => item.currEnergy) ?? []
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
        // data: ['昨日能耗', '今日能耗'],
        // x: 'center',
        right: '3%',
        top: '3%',
        // icon: chartType === 'bar' ? 'circle' : 'line',
        itemWidth: 12,
        itemHeight: 10,
        itemGap: 20,
        textStyle: {
          color: color.legendText,
        },
      },
      grid: {
        left: '3%',
        right: '3%',
        top: '15%',
        containLabel: true,
      },
      color: ['#F4937E', '#4879E1'],
      xAxis: [
        {
          type: 'category',
          data: xData,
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
      yAxis: [
        {
          type: 'value',
          name: '单位：' + unit,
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
        },
      ],
      series: [],
    }
  }, [color, xData, unit])

  const barOption = useMemo(() => {
    return {
      ...basicOption,
      //   color: ['#619bf3'],
      series: [
        {
          name:
            (timeDimension === 'DAY'
              ? '昨天'
              : timeDimension === 'WEEK'
              ? '上周'
              : timeDimension === 'MONTH'
              ? '上月'
              : timeDimension === 'QUARTER'
              ? '上季度'
              : '去年') + '能耗',
          type: 'bar',
          barGap: 10,
          barWidth: 12,
          emphasis: {
            focus: 'series',
          },
          data: yesterday,
        },
        {
          name:
            (timeDimension === 'DAY'
              ? '今天'
              : timeDimension === 'WEEK'
              ? '本周'
              : timeDimension === 'MONTH'
              ? '本月'
              : timeDimension === 'QUARTER'
              ? '本季度'
              : '今年') + '能耗',
          type: 'bar',
          barGap: 0,
          barWidth: 12,
          emphasis: {
            focus: 'series',
          },
          data: today,
        },
      ],
    }
  }, [basicOption, timeDimension, today, yesterday])

  const instance = useRef<EChartsType>()

  useEffect(() => {
    console.log(barOption)
    instance.current?.setOption(barOption)
  }, [barOption])

  return (
    <div style={{ position: 'relative', height: '380px' }}>
      {data?.length > 0 && (
        <BarChart
          option={basicOption}
          height="380px"
          width="100%"
          getInstance={(e) => {
            instance.current = e
          }}
        />
      )}

      {data?.length === 0 && <Empty height={60} />}
    </div>
  )
}
export default Chart
