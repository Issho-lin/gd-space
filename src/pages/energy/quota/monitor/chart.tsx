import type { ResQutoMonitorHour } from '@/api/energy/quota'
import { LineChart } from '@/components/charts'
import Legend from './legend'
import { useMemo } from 'react'
import { useColor } from './hook'
import { genHtml } from '@/components/charts/basicTooltip'
interface IProps {
  data: ResQutoMonitorHour[]
  unit?: string
}

const legendData = [
  { color: '#619bf3', text: '正偏差', type: 'round' },
  { color: '#6cd4e5', text: '负偏差', type: 'round' },
  { color: '#e6e6e6', text: '无偏差', type: 'round' },
  { color: '#919afe', text: '计划能耗', type: 'line' },
]

const Chart: React.FC<IProps> = ({ data, unit }) => {
  const color = useColor()

  const xAxis = useMemo(() => {
    return data?.map((item) => `${item.hourTime}:00`)
  }, [data])

  const barData = useMemo(() => {
    return data?.map((item) => ({
      value: item.actualEnergy ?? 0,
      extra: item.actualEnergy ?? 0,
      itemStyle: {
        borderRadius: [50, 50, 0, 0],
        color:
          item.deviationHeight === 1
            ? '#619bf3'
            : item.deviationHeight === -1
            ? '#6cd4e5'
            : '#e6e6e6',
      },
    }))
  }, [data])

  const lineData = useMemo(() => {
    return data?.map((item) => ({
      value: item.planEnergy ?? 0,
      extra: item.planEnergy ?? 0,
    }))
  }, [data])

  const diffData = useMemo(() => {
    return data?.map((item) => ({
      value: Math.abs(Number(item.deviationEnergy ?? 0)),
      extra: item.deviationEnergy,
    }))
  }, [data])

  const option = useMemo(() => {
    return {
      xAxis: {
        type: 'category',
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
        boundaryGap: false,
        // data: new Array(24).fill(0).map((_, idx) => {
        //   const item = idx - 23 + new Date().getHours()
        //   return item < 0 ? item + 24 : item
        // }),
        data: xAxis,
      },
      yAxis: {
        type: 'value',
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
      series: [
        {
          data: barData,
          type: 'bar',
          name: '实际能耗',
          barWidth: 12,
        },
        {
          data: lineData,
          type: 'line',
          name: '计划能耗',
          showSymbol: false,
          itemStyle: { color: '#919afe' },
        },
        {
          data: diffData,
          type: 'line',
          name: '能耗差额',
          showSymbol: false,
          symbol: 'none',
          lineStyle: { color: 'transparent' },
          itemStyle: { color: '#f5222d' },
        },
      ],
      grid: {
        containLabel: true,
        left: '5%',
        right: '5%',
        bottom: 40,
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
    }
  }, [xAxis, barData, lineData, diffData, color, unit])

  return (
    <div style={{ width: '100%', height: '500px', position: 'relative' }}>
      <Legend data={legendData} style={{ position: 'absolute', right: '80px' }} />
      <LineChart height="480px" option={option} />
    </div>
  )
}
export default Chart
