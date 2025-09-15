import PieChart from '@/components/charts/pie'
import { useMemo } from 'react'

interface IProps {
  data?: {
    name: string
    value: number
    itemStyle: { color: string }
  }[]
  total?: number
}

const Plan: React.FC<IProps> = ({ data = [], total = 0 }) => {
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
      title: {
        text: `${total}`,
        x: 'center',
        y: '40%',
        subtext: '未消警总数',
        itemGap: 2,
        textStyle: {
          color: '#060606',
          fontSize: 20,
          fontFamily: 'Arial',
        },
        subtextStyle: {
          color: 'rgba(66, 66, 66, 0.6)',
        },
      },
      series: [
        {
          name: '抄表计划',
          type: 'pie',
          // minAngle: 1,
          startAngle: 30,
          position: 'outer',
          alignTo: 'edge',
          margin: 10,
          radius: ['30%', '65%'],
          center: ['50%', '50%'],
          avoidLabelOverlap: true,
          label: {
            show: true,
            borderWidth: 1,
            borderRadius: 5,
            borderColor: '#F0927C',
            backgroundColor: '#FCF1EF',
            // width: 126,
            height: 30,
            lineHeight: 32,
            padding: [0, 10, 0, 10],
            formatter: (params) => {
              // 模拟小圆点的效果
              return `{dot|} {name|${params.name}} {value|${params.value}}`
            },
            rich: {
              dot: {
                backgroundColor: 'inherit', // 圆点颜色与扇区颜色一致
                width: 7,
                height: 7,
                borderRadius: 3.5,
                align: 'center',
                verticalAlign: 'middle',
              },
              name: {
                fontSize: 12,
                color: '#424242',
                padding: [0, 10, 0, 2],
              },
              value: {
                fontSize: 14,
                fontWeight: 600,
                color: '#0B0B0B',
              },
            },
          },
          labelLine: {
            show: true,
            length: 30,
            // showAbove: true,
            // lineStyle: { color: '#E4E4E4' }
          },
          emptyCircleStyle: {
            color: '#f6f6f6',
          },
          showEmptyCircle: true,
          data,
        },
      ],
    }
  }, [data, total])
  return <PieChart option={option} height="calc(100% - 22px)" />
}
export default Plan
