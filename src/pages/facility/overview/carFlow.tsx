import { BarChart } from '@/components/charts'
import { genHtml } from '@/components/charts/basicTooltip'
import { useStyleStore } from '@store/style'
import * as echarts from 'echarts/core'
import { useCallback, useMemo } from 'react'

// const data = {
//   yAxis: [10, 20, 30, 40, 50, 60],
//   xAxis: ['00:00', '01:00', '02:00', '03:00', '04:00', '05:00'],
// }

interface IProps {
  data: {
    inFlow: number[]
    outFlow: number[]
    xAxis: string[]
  }
}

const CarFlow: React.FC<IProps> = ({ data }) => {
  const Max = useCallback((v) => {
    return v ? (Math.ceil(Math.max(...v) / 4) * 4 >= 4 ? Math.ceil(Math.max(...v) / 4) * 4 : 4) : 4
  }, [])

  const Interval = useCallback((v) => {
    return v ? (Math.ceil(Math.max(...v) / 4) >= 1 ? Math.ceil(Math.max(...v) / 4) : 1) : 1
  }, [])

  const theme = useStyleStore((state) => state.theme)

  const color = useMemo(() => {
    if (theme === 'dark') {
      return {
        text: '#ffffffc9',
        axisLine: '#264B97',
        splitLine: '#264B97',
        legendText: '#ffffff',
      }
    }
    return {
      text: 'rgba(162, 162, 162, 1)',
      axisLine: 'rgba(103, 160, 255, 0.28)',
      splitLine: 'rgba(103, 160, 255, 0.28)',
      legendText: '#181818',
    }
  }, [theme])

  const option = useMemo(() => {
    return {
      grid: {
        left: '6%',
        right: '6%',
        top: '15%',
        bottom: '5%',
        containLabel: true,
      },
      color: ['rgba(138, 131, 237, 1)', 'rgba(75, 143, 249, 1)'],
      textStyle: {
        fontSize: '95%',
      },
      legend: {
        textStyle: {
          color: color.legendText,
          fontSize: 12,
        },
        top: '0',
        itemWidth: 10,
        itemHeight: 10,
        itemGap: 60,
        data: ['出口流量', '入口流量'],
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          animation: false,
        },
        padding: 0,
        formatter: (params: any) => {
          return genHtml({
            title: params[0].name,
            items: params.map((item) => ({
              label: item.marker + item.seriesName,
              value: item.value,
            })),
          })
        },
      },
      xAxis: [
        {
          axisLabel: {
            fontSize: 12,
            color: color.text,
          },
          axisLine: {
            lineStyle: {
              color: color.axisLine,
            },
          },
          axisTick: {
            show: false,
          },
          type: 'category',
          data: data.xAxis,
        },
      ],
      yAxis: [
        {
          type: 'value',
          axisLabel: {
            show: true,
            color: color.text,
            fontSize: 12,
          },
          axisLine: {
            lineStyle: {
              color: color.axisLine,
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: color.splitLine,
              type: 'dashed',
            },
          },
          max: Max([...data?.inFlow, ...data?.outFlow]),
          interval: Interval([...data?.inFlow, ...data?.outFlow]),
        },
      ],
      series: [
        {
          name: '出口流量',
          type: 'bar',
          barWidth: 10,
          barGap: 0,
          data: data.outFlow,
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(138, 131, 237, 1)',
              },
              {
                offset: 1,
                color: 'rgba(241, 246, 255, 0.37)',
              },
            ]),
          },
        },
        {
          name: '入口流量',
          type: 'bar',
          barWidth: 10,
          barGap: 0,
          data: data.inFlow,
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(75, 143, 249, 1)',
              },
              {
                offset: 1,
                color: 'rgba(241, 246, 255, 0.37)',
              },
            ]),
          },
        },
      ],
    }
  }, [
    color.legendText,
    color.text,
    color.axisLine,
    color.splitLine,
    data.xAxis,
    data.inFlow,
    data.outFlow,
    Max,
    Interval,
  ])
  return <BarChart option={option} height="calc(100% - 36px)" />
}
export default CarFlow
