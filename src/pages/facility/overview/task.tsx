import PieChart from '@/components/charts/pie'
import { useMemo } from 'react'

interface IProps {
  data?: {
    name: string
    value: number
    itemStyle: { color: string }
  }[]
}

const Task: React.FC<IProps> = ({ data = [] }) => {
  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'item',
        formatter: (params: any) => {
          return (
            params.marker +
            params.name +
            '：' +
            `<span>${params.value}</span>&nbsp;&nbsp;<span>${params.percent}%</span>`
          )
        },
      },
      legend: {
        show: true,
        data: data.map((item) => item.name),
        y: 'center',
        right: '25%',
        orient: 'vertical',
        itemWidth: 12,
        itemHeight: 12,
        icon: 'rect',
        itemGap: 20,
        formatter: (name) => {
          //   const value = data.find((item) => item.name === name)?.value
          return `{name|${name}}`
        },
        textStyle: {
          rich: {
            value: {
              fontSize: 15,
              color: '#060606',
              fontWeight: 'bold',
              padding: [0, 0, 0, 14],
              fontFamily: 'Arial',
            },
            name: {
              fontSize: 12,
              color: '#424242',
            },
          },
        },
      },
      series: [
        {
          name: '任务',
          type: 'pie',
          radius: ['0%', '76%'],
          center: ['35%', '50%'],
          avoidLabelOverlap: false,
          label: {
            show: false,
          },
          labelLine: {
            show: false,
            length: 30,
          },
          emptyCircleStyle: {
            color: '#f6f6f6',
          },
          showEmptyCircle: true,
          data,
        },
      ],
    }
  }, [data])
  return <PieChart option={option} height="calc(100% - 36px)" />
}
export default Task
