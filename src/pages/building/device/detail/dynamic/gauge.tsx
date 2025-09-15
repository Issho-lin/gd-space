import { Gauge } from '@/components/charts'
import { useMemo } from 'react'
import icon1 from '@/assets/img/guage/temperature.png'
import icon2 from '@/assets/img/guage/humidity.png'
import { useStyleStore } from '@store/style'

interface IProps {
  data: {
    code: string
    name: string
    value: number
    unit: string
  }
}

const GuageChart: React.FC<IProps> = ({ data }) => {
  const theme = useStyleStore((state) => state.theme)
  const option = useMemo(() => {
    return {
      angleAxis: {
        axisLine: {
          show: false,
        },
        axisLabel: {
          show: false,
        },
        splitLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        min: 0,
        max: 200,
        boundaryGap: ['0', '100'],
        startAngle: 180,
        endAngle: 0,
      },
      radiusAxis: {
        type: 'category',
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          show: false,
        },
        z: 10,
      },
      polar: {
        radius: '110%',
        center: ['50%', '60%'],
      },
      title: {
        show: true,
        text: '',
        x: 'center',
        bottom: '35.5%',
        z: 11,
        backgroundColor: '#ffffff',
        shadowBlur: 10,
        shadowColor: 'rgba(0, 0, 0, 0.13)',
        width: 10,
        height: 10,
        borderRadius: 5,
      },
      series: [
        {
          type: 'bar',
          data: [, 50],
          coordinateSystem: 'polar',
          barMaxWidth: 16,
          z: 5,
          silent: true,
          name: 'A',
          roundCap: true,
          color: '#7eacf7',
          barGap: '-100%',
        },
        {
          type: 'bar',
          data: [, 70],
          z: 4,
          silent: true,
          coordinateSystem: 'polar',
          barMaxWidth: 16,
          name: 'B',
          roundCap: true,
          color: '#74e0a3',
          barGap: '-100%',
        },
        {
          type: 'bar',
          data: [, 85],
          z: 3,
          silent: true,
          coordinateSystem: 'polar',
          barMaxWidth: 16,
          name: 'C',
          roundCap: true,
          color: '#fea94c',
          barGap: '-100%',
        },
        {
          type: 'bar',
          data: [, 100],
          z: 2,
          silent: true,
          coordinateSystem: 'polar',
          barMaxWidth: 16,
          name: 'D',
          roundCap: true,
          color: '#ea4432',
          barGap: '-100%',
        },
        {
          type: 'gauge',
          radius: '90%',
          center: ['50%', '62%'],
          startAngle: 180,
          endAngle: 0,
          z: 10,
          axisLine: {
            show: false,
          },
          splitLine: {
            show: false,
            length: 15,
            lineStyle: {
              color: theme === 'light' ? 'rgba(11, 11, 11, 0.08)' : 'rgba(103, 160, 255, 0.48)',
            },
          },
          axisTick: {
            show: true,
            lineStyle: {
              color: theme === 'light' ? 'rgba(11, 11, 11, 0.08)' : 'rgba(103, 160, 255, 0.48)',
            },
          },
          axisLabel: {
            show: true,
            color: theme === 'light' ? 'rgba(59, 57, 57, 0.3)' : 'rgba(103, 160, 255, 0.48)',
            fontSize: 12,
          },
          pointer: {
            show: true,
            // offsetCenter: [0, -20],
            length: '48%',
            width: 4,
            itemStyle: {
              color: 'rgba(126, 172, 247, 1)',
            },
            // icon: `image://${pointer}`
          },
          anchor: {
            show: true,
            icon: 'circle',
            showAbove: true,
            offsetCenter: [0, 2],
            size: 20,
            itemStyle: {
              shadowBlur: 10,
              shadowColor: 'rgba(0, 0, 0, 0.13)',
            },
          },
          title: {
            show: true,
            width: 52,
            height: 52,
            backgroundColor: { image: data.code.includes('Temperature') ? icon1 : icon2 },
            offsetCenter: [0, '-92%'],
            formatter: () => ' ',
            padding: 0,
          },
          detail: {
            offsetCenter: [0, '50%'],
            valueAnimation: true,
            formatter: function (value: number) {
              return '{value|' + value.toFixed(0) + data.unit + '}\n{name|' + data.name + '}'
            },
            rich: {
              value: {
                fontSize: 30,
                color: theme === 'light' ? '#0E0E0E' : '#ffffff',
                fontWeight: 'bolder',
                padding: [10, 0, 20, 0],
              },
              name: {
                fontSize: 14,
                color: theme === 'light' ? '#0E0E0E' : '#ffffff',
                width: 89,
                height: 28,
                backgroundColor: 'rgba(97,153,246,0.12)',
                borderRadius: 14,
              },
            },
          },
          data: [
            {
              value: data.value,
            },
          ],
        },
      ],
      legend: {
        show: false,
      },
      tooltip: {
        show: false,
      },
    }
  }, [data, theme])
  return <Gauge option={option} height="100%" />
}
export default GuageChart
