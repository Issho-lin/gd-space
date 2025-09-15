import { LineChart } from '@/components/charts'
import { genHtml } from '@/components/charts/basicTooltip'
import { useStyleStore } from '@store/style'
import { useMemo } from 'react'
import * as echarts from 'echarts/core'

interface IProps {
  data: {
    xAxis: string[]
    planEnergy: string[]
    actualEnergy: string[]
    deviationEnergy: string[]
  }
  unit?: string
}

const _LineChart: React.FC<IProps> = ({ data, unit = '' }) => {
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
        left: '2%',
        right: '2%',
        top: '15%',
        bottom: '10%',
        containLabel: true,
      },
      legend: {
        right: '2%',
        itemGap: 40,
        data: ['实际能耗', '计划能耗'],
        textStyle: {
          color: color.legendText,
        },
      },
      color: ['rgba(113, 168, 253, 1)', 'rgba(238, 104, 59, 1)'],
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
            items: params.map((item: any) => ({
              label: item.marker + item.seriesName,
              value: `${item.data.extra} ${unit}`,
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
        },
      ],
      series: [
        {
          name: '实际能耗',
          type: 'line',
          smooth: true,
          showSymbol: false,
          data: data.actualEnergy.map((item) => ({ value: item, extra: item })),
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
        {
          name: '计划能耗',
          type: 'line',
          smooth: true,
          showSymbol: false,
          data: data.planEnergy.map((item) => ({ value: item, extra: item })),
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(238, 104, 59, 1)',
              },
              {
                offset: 1,
                color: 'rgba(241, 246, 255, 0.37)',
              },
            ]),
          },
        },
        {
          name: '能耗差额',
          type: 'line',
          data: data.deviationEnergy.map((item) => ({ value: Math.abs(+item), extra: item })),
          showSymbol: false,
          symbol: 'none',
          lineStyle: { color: 'transparent' },
          itemStyle: { color: '#56cf8a' },
        },
      ],
    }
  }, [color, data, unit])
  return <LineChart option={option} height="360px" width="100%" />
}
export default _LineChart
