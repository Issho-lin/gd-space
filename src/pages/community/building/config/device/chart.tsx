/*
 * @Author: linqibin
 * @Date: 2022-04-29 15:57:37
 * @LastEditors: liuyue
 * @LastEditTime: 2022-07-13 16:03:31
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo } from 'react'
import { LineChart } from '@/components/charts'
import type { MonitorLineType } from '@/api/community/building/monitor'
import { useStyleStore } from '@store/style'
// import { useModel } from 'umi'

const chartsColor = {
  darker: {
    axisLabel: '#7BA9D2',
    axisLine: '#4A4F69',
    borderColor: '#232738',
    splitLine: '#4A4F69',
    legendColor: '#7BA9D2',
  },
  whiter: {
    axisLabel: '#3C3C3C',
    axisLine: '#979797',
    borderColor: '#ffffff',
    splitLine: '#DCDCDC',
    legendColor: '#3C3C3C',
  },
}

const MonitorChart: React.FC<{
  data: MonitorLineType
  name?: string
}> = ({ data, name }) => {
  const { buildstyle } = useStyleStore()

  const xAxis = useMemo(() => {
    return data.data.map((item) => item.X)
  }, [data])
  const yAxis = useMemo(() => {
    return data.data.map((item) => item.Y)
  }, [data.data])
  const interval = useMemo(() => {
    // 测试小肥强烈要求这么判断
    if (name?.endsWith('状态')) {
      return {
        interval: 1,
        min: 0,
        max: 1,
      }
    }
    return {}
  }, [name])
  const option = useMemo(() => {
    return {
      legend: {
        data: ['采集值', '警戒线'],
        x: 'center',
        bottom: '8%',
        itemWidth: 20,
        itemHeight: 7,
        itemGap: 40,
        textStyle: {
          color: chartsColor[buildstyle].legendColor,
          fontSize: 14,
        },
      },
      grid: {
        left: '0',
        right: '15',
        top: '20%',
        bottom: '20%',
        containLabel: true,
      },
      color: ['#3388FF'],
      textStyle: {
        fontSize: '95%',
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          animation: false,
        },
      },
      xAxis: [
        {
          axisLabel: {
            fontSize: 12,
            color: chartsColor[buildstyle].axisLabel,
          },
          axisLine: {
            lineStyle: {
              color: chartsColor[buildstyle].axisLine,
            },
          },
          axisTick: {
            show: false,
          },
          type: 'category',
          boundaryGap: false,
          data: xAxis,
        },
      ],
      yAxis: [
        {
          type: 'value',
          axisLabel: {
            show: true,
            color: chartsColor[buildstyle].axisLabel,
            fontSize: 12,
          },
          axisLine: {
            lineStyle: {
              color: chartsColor[buildstyle].axisLine,
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: chartsColor[buildstyle].splitLine,
              type: 'dashed',
            },
          },
          name: data.unit,
          nameGap: 30,
          nameTextStyle: { color: chartsColor[buildstyle].axisLabel, fontSize: 12 },
          ...interval,
        },
      ],
      series: [
        {
          name: '采集值',
          type: 'line',
          // smooth: true,
          symbol: 'circle',
          showSymbol: false,
          showAllSymbol: true,
          symbolSize: 8,
          data: yAxis,
        },
        {
          name: '警戒线',
          type: 'line',
          color: '#FF6600',
          smooth: true,
          symbol: 'circle',
          showSymbol: false,
          showAllSymbol: true,
          symbolSize: 8,
          lineStyle: {
            normal: {
              width: 1,
              // type: 'dashed'
            },
          },
          data: yAxis.map(() => data.max),
        },
      ],
    }
  }, [buildstyle, data.max, data.unit, interval, xAxis, yAxis])

  return <LineChart option={option} height="100%" />
}
export default MonitorChart
