/*
 * @Author: linqibin
 * @Date: 2022-04-26 17:19:43
 * @LastEditors: linqibin
 * @LastEditTime: 2022-07-11 17:27:59
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useMemo, useRef } from 'react'
import { LineChart } from '@/components/charts'
import * as echarts from 'echarts/core'
import { useResize } from '@/hooks'
// import { useModel } from 'umi'
import type { MonitorLineType } from '@/api/community/building/monitor'
import type { EChartsType } from 'echarts'
import { useStyleStore } from '@store/style'

const MonitorChart: React.FC<{
  data: MonitorLineType
  itemName?: string
}> = ({ data, itemName }) => {
  const instance = useRef<EChartsType>()

  const { buildstyle } = useStyleStore()

  const xAxis = useMemo(() => {
    return data.data.map((item) => item.X)
  }, [data])
  const yAxis = useMemo(() => {
    return data.data.map((item) => item.Y)
  }, [data.data])
  const interval = useMemo(() => {
    // 测试小肥强烈要求这么判断
    if (itemName?.endsWith('状态')) {
      return {
        interval: 1,
        min: 0,
        max: 1,
      }
    }
    return {}
  }, [itemName])
  const option = useMemo(() => {
    return {
      legend: {
        data: ['采集值', '警戒线'],
        x: 'center',
        bottom: '8%',
        itemWidth: 20,
        itemHeight: 8,
        itemGap: 40,
        textStyle: {
          color: buildstyle === 'darker' ? '#BFC1CB' : '#3C3C3C',
        },
      },
      grid: {
        left: '6%',
        right: '6%',
        top: '20%',
        bottom: '20%',
        containLabel: true,
      },
      color: ['#317CE5'],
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
            color: buildstyle === 'darker' ? '#7BA9D2' : '#3C3C3C',
          },
          axisLine: {
            lineStyle: {
              color: buildstyle === 'darker' ? '#5E6687' : '#979797',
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
            color: buildstyle === 'darker' ? '#7BA9D2' : '#3C3C3C',
            fontSize: 12,
          },
          axisLine: {
            lineStyle: {
              color: 'rgba(0, 159, 217, 0.2)',
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: buildstyle === 'darker' ? '#4A4F69' : '#DCDCDC',
              type: 'dashed',
            },
          },
          name: itemName ? `${itemName}${data.unit ? `(${data.unit})` : ''}` : data.unit || '',
          nameGap: 30,
          nameTextStyle: { color: buildstyle === 'darker' ? '#BFC1CB' : '#3C3C3C', fontSize: 12 },
          ...interval,
        },
      ],
      series: [
        {
          name: '采集值',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          showSymbol: false,
          showAllSymbol: true,
          symbolSize: 8,
          data: yAxis,
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(49, 124, 229, 0.5)',
              },
              {
                offset: 1,
                color: 'rgba(49, 124, 229, 0.01)',
              },
            ]),
          },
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
  }, [xAxis, itemName, data.unit, data.max, buildstyle, interval, yAxis])

  const getInstance = useCallback((ins) => {
    instance.current = ins
  }, [])

  useResize(() => {
    if (!instance.current) {
      return
    }
    instance.current.resize()
  }, true)

  return <LineChart option={option} getInstance={getInstance} height="100%" />
}
export default MonitorChart
