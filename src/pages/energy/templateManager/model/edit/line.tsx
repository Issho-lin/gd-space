import { useApi } from '@hooks'
import dayjs, { Dayjs } from 'dayjs'
import { useEffect, useMemo } from 'react'
import { LineChart } from '@/components/charts'

interface IP {
  subItemId?: string
  queryDate: Dayjs | null
}
const EnergyLine: React.FC<IP> = ({ subItemId, queryDate }) => {
  const { useEnergyModelApi } = useApi('EnergyGraph')
  const { queryEnergyModelLineApi, modelLine } = useEnergyModelApi()
  useEffect(() => {
    if (subItemId === undefined) return
    const params = { subItemId, queryDate: dayjs(queryDate).format('YYYY-MM-DD') }
    queryEnergyModelLineApi.run(params)
  }, [subItemId, queryDate])

  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
        },
      },
      legend: {
        // data: ['用能正常', '用能过高', '用能过低'],
        data: ['用量'],
        right: '0',
      },
      color: ['#91cc75', '#fac858', '#ee6666'],
      xAxis: [
        {
          type: 'category',
          data: modelLine.map((v) => v.dayTime),
        },
      ],
      yAxis: [
        {
          type: 'value',
        },
      ],
      series: [
        {
          //   name: '用能正常',
          name: '用量',
          type: 'bar',
          barGap: 0,
          emphasis: {
            focus: 'series',
          },
          data: modelLine.map((v) => v.usedDegrees),
        },
        // {
        //   name: '用能过高',
        //   type: 'bar',
        //   barGap: 0,
        //   emphasis: {
        //     focus: 'series',
        //   },
        //   data: modelLine.map((v) => Math.floor(Math.random() * 1000 + 200)),
        // },
        // {
        //   name: '用能过低',
        //   type: 'bar',
        //   barGap: 0,
        //   emphasis: {
        //     focus: 'series',
        //   },
        //   data: modelLine.map((v) => Math.floor(Math.random() * 1000 + 200)),
        // },
      ],
    }
  }, [modelLine])
  return <LineChart option={option} height={'380px'} />
}
export default EnergyLine
