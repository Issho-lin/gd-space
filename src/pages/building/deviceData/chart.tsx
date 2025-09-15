import React, { useEffect, useMemo, useRef } from 'react'
import { LineChart } from '@/components/charts'
import Color from '@/utils/color'
import { colors } from './color'

interface ChartProps {
  unit?: string
  dataSource: any[]
  legend?: { title: string; key: string }[]
}

const Chart: React.FC<ChartProps> = ({ unit, dataSource, legend }) => {
  const chartInstance = useRef<echarts.ECharts | null>(null)

  useEffect(() => {
    console.log(dataSource)
  }, [dataSource])

  // 标准化的图表配置
  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
        formatter: (params: any) => {
          const time = params[0].name
          let result = `${time}<br/>`
          params.forEach((param: any) => {
            result += `${param.marker}${param.seriesName}: ${param.value} ${unit ?? ''}<br/>`
          })
          return result
        },
      },
      legend: {
        data: legend?.map((item) => item.title),
        top: 10,
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '2%',
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: dataSource.map((item) => ({ value: item.collectTime, textStyle: { fontSize: 12 } })),
      },
      yAxis: [
        {
          type: 'value',
          name: unit,
        },
      ],
      series: legend?.map((item, idx) => ({
        name: item.title,
        type: 'line',
        data: dataSource.map((d) => d[item.key] ?? 0),
        itemStyle: {
          color: colors[idx] ?? Color.Hex(),
        },
        lineStyle: {
          width: 2,
        },
        symbolSize: 0,
      })),
    }
  }, [dataSource, legend, unit])

  console.log(option)

  useEffect(() => {
    const handleResize = () => {
      chartInstance.current?.resize()
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div style={{ height: 'calc(100vh - 400px)' }}>
      <LineChart
        option={option}
        height="100%"
        getInstance={(instance) => {
          chartInstance.current = instance
        }}
      />
    </div>
  )
}
export default Chart
