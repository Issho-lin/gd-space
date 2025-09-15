import { LineChart } from '@/components/charts'
import { genHtml } from '@/components/charts/basicTooltip'
import { useStyleStore } from '@store/style'
import * as echarts from 'echarts/core'
import { useMemo } from 'react'

// const data = {
//   yAxis: [10, 20, 30, 40, 50, 60],
//   xAxis: ['00:00', '01:00', '02:00', '03:00', '04:00', '05:00'],
// }

interface IProps {
  data: {
    yAxis: number[]
    xAxis: string[]
  }
}

const DoorFlow: React.FC<IProps> = ({ data }) => {
  const interval = useMemo(() => {
    if (Math.max(...data.yAxis) < 6) {
      return {
        interval: 1,
        min: 0,
        max: 6,
      }
    }
    return {}
  }, [data.yAxis])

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
      color: ['rgba(75, 143, 249, 1)'],
      textStyle: {
        fontSize: '95%',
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
          boundaryGap: false,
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
          ...interval,
        },
      ],
      series: [
        {
          name: '门禁流量',
          type: 'line',
          smooth: true,
          showSymbol: false,
          data: data.yAxis,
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
  }, [color.text, color.axisLine, color.splitLine, data.xAxis, data.yAxis, interval])
  return <LineChart option={option} height="calc(100% - 36px)" />
}
export default DoorFlow
