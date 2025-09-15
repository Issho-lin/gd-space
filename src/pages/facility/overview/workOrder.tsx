import PieChart from '@/components/charts/pie'
import { useMemo } from 'react'

interface IProps {
  data?: { name: string; value: number; itemStyle: any }[]
  title?: string
}
const WorkOrder: React.FC<IProps> = ({ data = [], title }) => {
  const total = useMemo(() => {
    return data.reduce((prev, cur) => prev + cur.value, 0)
  }, [data])
  const option = useMemo(() => {
    return {
      legend: {
        show: true,
        data: data.map((item) => item.name),
        y: '30%',
        right: '25%',
        orient: 'vertical',
        itemWidth: 12,
        itemHeight: 12,
        icon: 'rect',
        itemGap: 20,
        formatter: (name) => {
          const value = data.find((item) => item.name === name)?.value
          return `{name|${name}} {value|${value}} {percent|${
            total > 0 ? Number(Number(((value as number) / total) * 100).toFixed(2)) : 0
          }%}`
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
            percent: {
              fontSize: 15,
              color: '#e95532',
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
          name: '完成情况1',
          type: 'pie',
          radius: ['0', '50%'],
          center: ['35%', '40%'],
          avoidLabelOverlap: false,
          label: {
            show: true,
            position: 'center',
            formatter: () => `{value|${total}}\n{name|${title}}`,
            rich: {
              value: {
                fontSize: 20,
                color: '#060606',
                fontWeight: 'bold',
                padding: [0, 0, 4, 0],
                fontFamily: 'Arial',
              },
              name: {
                fontSize: 12,
                color: 'rgba(66, 66, 66, 0.6)',
              },
            },
          },
          labelLine: {
            show: false,
            length: 30,
          },
          data: [
            {
              value: 1,
              itemStyle: { color: '#FFFFFF', shadowColor: 'rgba(0, 0, 0, 0.1)', shadowBlur: 5 },
            },
          ],
          emptyCircleStyle: {
            color: '#f6f6f6',
          },
          showEmptyCircle: true,
          silent: true,
        },
        {
          name: '完成情况',
          type: 'pie',
          radius: ['68%', '76%'],
          center: ['35%', '40%'],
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
          silent: true,
          data:
            data.length === 1
              ? [
                  ...data,
                  { value: 100 - data[0].value, name: '全部', itemStyle: { color: '#f6f6f6' } },
                ]
              : data,
        },
      ],
    }
  }, [data, title, total])

  return <PieChart option={option} height="calc(100% - 36px)" />
}
export default WorkOrder
