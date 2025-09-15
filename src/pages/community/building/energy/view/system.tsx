/*
 * @Author: linqibin
 * @Date: 2022-04-28 17:13:41
 * @LastEditors: liuyue
 * @LastEditTime: 2022-07-12 15:08:45
 * @Description: 分系统能耗
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo } from 'react'
import { BarChart } from '@/components/charts'
import { Empty } from '@/components'
import { dataTip, chartsColor } from './const'
import { genHtml } from '@/components/charts/basicTooltip'
import { useMax, useInterval } from './hooks'
import { useStyleStore } from '@store/style'
// import { useModel } from 'umi'

const SystemEnergy: React.FC<{
  typeEnergy: any[]
  type: number
}> = ({ typeEnergy, type }) => {
  const { buildstyle } = useStyleStore()
  const data = useMemo(() => {
    return {
      xAxis: typeEnergy?.map((item: any) => item.countName),
      before: typeEnergy?.map((item: any) => item.beforeValue),
      current: typeEnergy?.map((item: any) => item.currentValue),
    }
  }, [typeEnergy])

  const max = useMax(data.before, data.current, 4)
  const interval = useInterval(data.before, data.current, 4)

  const option = useMemo(() => {
    return {
      grid: {
        left: '64px',
        right: '40px',
        top: '25%',
        bottom: '15%',
        // containLabel: true,
      },
      color: buildstyle === 'darker' ? ['#46B9EE', '#2C7DE5'] : ['#EF7258', '#F8A67F'],
      textStyle: {
        fontSize: '95%',
      },
      legend: {
        textStyle: {
          color: chartsColor[buildstyle].legendColor,
          fontSize: 14,
        },
        top: '20px',
        right: '32px',
        itemWidth: 10,
        itemHeight: 10,
        itemGap: 60,
        icon: 'circle',
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          animation: false,
        },
        padding: 0,
        formatter: (params: any) => {
          const items: any = []
          params.forEach((item: any) => {
            items.push({
              label: item.seriesName,
              value: item.value,
              pointColor: item.color,
            })
          })
          return genHtml({ title: params[0].name, items })
        },
      },
      xAxis: [
        {
          axisLabel: {
            fontSize: 12,
            color: chartsColor[buildstyle].axisLabel,
          },
          axisLine: {
            lineStyle: {
              color: chartsColor[buildstyle].axisLine,
            },
          },
          axisTick: {
            show: false,
          },
          type: 'category',
          data: data.xAxis,
        },
      ],
      yAxis: [
        {
          type: 'value',
          axisLabel: {
            show: true,
            color: chartsColor[buildstyle].axisLabel,
            fontSize: 12,
          },
          axisLine: {
            lineStyle: {
              color: chartsColor[buildstyle].axisLine,
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: chartsColor[buildstyle].splitLine,
              type: 'dashed',
            },
          },
          splitNumber: 4,
          max,
          interval,
        },
      ],
      series: [
        {
          name: dataTip[type]?.current,
          type: 'bar',
          barWidth: 14,
          barGap: 0,
          data: data.current,
        },
        {
          name: dataTip[type]?.before,
          type: 'bar',
          barWidth: 14,
          barGap: 0,
          data: data.before,
        },
      ],
    }
  }, [buildstyle, data, interval, max, type])
  return !data?.xAxis?.length ? <Empty /> : <BarChart option={option} height="100%" width="100%" />
}
export default SystemEnergy
