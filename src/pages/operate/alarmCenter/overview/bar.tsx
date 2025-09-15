import { LineChart } from '@/components/charts'
import { useMemo } from 'react'

const Bar: React.FC = () => {
  const mockData = [
    { date: '2024/10/3', value: 340 },
    { date: '2024/10/4', value: 370 },
    { date: '2024/10/5', value: 420 },
    { date: '2024/10/6', value: 480 },
    { date: '2024/10/7', value: 570 },
    { date: '2024/10/8', value: 680 },
    { date: '2024/10/9', value: 420 },
  ]

  const option = useMemo(
    () => ({
      grid: {
        left: '3%',
        right: '4%',
        bottom: '0',
        top: 40,
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        data: mockData.map((item) => item.date),
        axisLabel: {
          formatter: (value: string) => value.slice(5),
        },
      },
      yAxis: {
        type: 'value',
        name: '次',
        splitNumber: 5,
        splitLine: {
          lineStyle: {
            type: 'dashed',
          },
        },
        axisLabel: {
          formatter: (value: number) => value,
        },
      },
      series: [
        {
          type: 'bar',
          data: mockData.map((item) => item.value),
          itemStyle: {
            color: '#69b1ff',
            opacity: (value: any, index: number) => {
              return index === mockData.length - 1 ? 0.5 : 1
            },
          },
          barWidth: 20,
        },
      ],
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  return <LineChart option={option} height="calc(100% - 48px)" />
}

export default Bar
