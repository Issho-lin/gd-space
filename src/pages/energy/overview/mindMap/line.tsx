import { useApi } from '@hooks'
import dayjs from 'dayjs'
import { useEffect, useMemo } from 'react'
import { LineChart } from '@/components/charts'
import { useColor } from './const'

interface IP {
  subItemId?: string
}
const EnergyLine: React.FC<IP> = ({ subItemId }) => {
  const color = useColor()
  const { useEnergyModelApi } = useApi('EnergyGraph')
  const { queryEnergyModelLineApi, modelLine } = useEnergyModelApi()
  useEffect(() => {
    if (subItemId === undefined) return
    const params = { subItemId, queryDate: dayjs().format('YYYY-MM-DD') }
    queryEnergyModelLineApi.run(params)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subItemId])

  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
        },
      },
      legend: {
        data: ['用量'],
        right: '0',
        itemWidth: 12,
        itemHeight: 8,
        textStyle: {
          color: color.legendText,
        },
      },
      color: ['#619bf3'],
      xAxis: [
        {
          type: 'category',
          data: modelLine.map((v) => v.dayTime),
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
      series: [
        {
          name: '用量',
          type: 'bar',
          barGap: 0,
          barWidth: 12,
          emphasis: {
            focus: 'series',
          },
          data: modelLine.map((v) => v.usedDegrees),
        },
      ],
    }
  }, [modelLine, color])
  return <LineChart option={option} height={'340px'} />
}
export default EnergyLine
