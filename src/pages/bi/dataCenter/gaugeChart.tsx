/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-14 16:11:51
 * @Description: 仪表盘
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import ReactEChartsCore from 'echarts-for-react/lib/core'
import * as echarts from 'echarts/core'
import { GaugeChart, CustomChart } from 'echarts/charts'
import {
  GridComponent,
  TooltipComponent,
  TitleComponent,
  DatasetComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { useResize } from '@/hooks'

echarts.use([
  GaugeChart,
  CustomChart,
  GridComponent,
  TooltipComponent,
  TitleComponent,
  DatasetComponent,
  CanvasRenderer,
])

const _GaugeChart: React.FC<{
  height?: string
  radius?: number
  data: number
  name: string
  progressColor?: string
  axisColor?: string
  lineColor?: string
  ringColor?: string
}> = ({
  height = '12vw',
  radius = 60,
  data,
  name,
  progressColor = '#66ee9c',
  axisColor = '#1c5a73',
  lineColor = '#66ee9c',
  ringColor = '#0CD3DB',
}) => {
  const [scale, setScale] = useState(() => {
    return innerWidth >= 1700 ? 0.7 : 0.9
  })
  const [angle, setAngle] = useState(0)
  const option = useMemo(() => {
    return {
      series: [
        // 最外层线
        {
          type: 'gauge',
          name: '外层辅助',
          radius,
          startAngle: 180,
          endAngle: -180,
          min: 0,
          max: 100,
          splitNumber: 5,
          pointer: {
            show: false,
          },
          axisLine: {
            roundCap: true,
            show: true,
            lineStyle: {
              color: [[1, lineColor]],
              width: 1,
              shadowColor: 'rgba(0,138,255,0.45)',
              shadowBlur: 5,
              shadowOffsetX: 1,
              shadowOffsetY: 1,
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            show: false,
          },
          axisLabel: {
            show: false,
          },
        },
        //   间隔条形
        {
          name: '间隔条形',
          type: 'gauge',
          radius: radius - 10,
          min: 0,
          max: 10000,
          z: 4,
          splitNumber: 14,
          startAngle: 180,
          endAngle: -180,
          axisLine: {
            lineStyle: {
              opacity: 0,
            },
          },
          axisLabel: {
            show: false,
          },
          axisTick: {
            show: true,
            length: 12,
            splitNumber: 2,
            distance: -12,
            lineStyle: {
              color: '#033370',
              width: 2,
            },
          },
          splitLine: {
            show: false,
          },
          detail: {
            show: false,
          },
          title: {
            show: false,
          },
        },
        // 数据
        {
          name: '内层数据刻度',
          type: 'gauge',
          radius: radius - 8,
          z: 3,
          min: 0,
          max: 100,
          startAngle: 180,
          endAngle: -180,
          // 进度的颜色
          axisLine: {
            roundCap: true,
            lineStyle: {
              width: 10,
              // color: [[0.2, '#77D97F'],[0.8, '#4285F4'],[1, '#FF7E7F']],
              color: [
                // [dataArr/10000,'#fff'],
                [1, axisColor],
              ],
            },
          },
          progress: {
            show: true,
            roundCap: false,
            width: 11,
            itemStyle: {
              color: {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  {
                    offset: 1,
                    color: progressColor,
                    // color: '#ff5414'
                  },
                ],
                // global: false // 缺省为 false
              },
              borderColor: '#1b5b76',
              borderWidth: '2',
            },
          },
          tooltip: {
            show: false,
          },
          axisLabel: {
            show: false,
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            show: false,
          },
          pointer: {
            show: false,
          },
          detail: {
            offsetCenter: ['4%', '0%'],
            formatter: function (value: number) {
              return '{value|' + value.toFixed(0) + '%}\n{name|' + name + '}'
            },
            rich: {
              value: {
                fontSize: 16,
                fontWeight: 'bolder',
                color: '#ffffff',
                textShadowBlur: '12',
                textShadowColor: '#3ea0b5',
              },
              name: {
                fontSize: 10,
                fontWeight: 'bolder',
                color: '#ffffff',
                textShadowBlur: '12',
                textShadowColor: '#3ea0b5',
              },
            },
          },
          data: [
            {
              value: data,
            },
          ],
          animation: false,
          //   animationEasing: 'cubicIn',
          //   animationDuration: 100
        },
        {
          name: 'ring5',
          type: 'custom',
          coordinateSystem: 'none',
          renderItem: function (
            _params: any,
            api: { getWidth: () => number; getHeight: () => number },
          ) {
            return {
              type: 'arc',
              shape: {
                cx: api.getWidth() / 2,
                cy: api.getHeight() / 2,
                r: (Math.min(api.getWidth(), api.getHeight()) / 2) * scale,
                startAngle: ((0 + angle) * Math.PI) / 180,
                endAngle: ((90 + angle) * Math.PI) / 180,
              },
              style: {
                stroke: ringColor,
                fill: 'transparent',
                lineWidth: 1,
              },
              silent: true,
            }
          },
          data: [0],
        },
        {
          name: 'ring5',
          type: 'custom',
          coordinateSystem: 'none',
          renderItem: function (
            _params: any,
            api: { getWidth: () => number; getHeight: () => number },
          ) {
            return {
              type: 'arc',
              shape: {
                cx: api.getWidth() / 2,
                cy: api.getHeight() / 2,
                r: (Math.min(api.getWidth(), api.getHeight()) / 2) * scale,
                startAngle: ((180 + angle) * Math.PI) / 180,
                endAngle: ((270 + angle) * Math.PI) / 180,
              },
              style: {
                stroke: ringColor,
                fill: 'transparent',
                lineWidth: 1,
              },
              silent: true,
            }
          },
          data: [0],
        },
      ],
    }
  }, [angle, axisColor, data, lineColor, name, progressColor, radius, ringColor, scale])

  const draw = useCallback(() => {
    setAngle((pre) => pre + 3)
    // window.requestAnimationFrame(draw)
  }, [])

  const onResize = useCallback(() => {
    if (innerWidth <= 1700) {
      setScale(0.9)
    } else {
      setScale(0.7)
    }
  }, [])

  useEffect(() => {
    draw()
    let timer = window.setInterval(draw, 50)
    return () => {
      clearInterval(timer)
      timer = 0
    }
  }, [draw])

  useResize(onResize)

  return (
    <ReactEChartsCore
      echarts={echarts}
      option={option}
      notMerge={true}
      lazyUpdate={true}
      style={{
        height,
      }}
    />
  )
}
export default _GaugeChart
