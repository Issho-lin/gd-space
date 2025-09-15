/*
 * @Author: linqibin
 * @Date: 2022-02-21 09:01:45
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-25 17:18:51
 * @Description: 支付方式
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Pie } from '@/components/charts'
import { useEffect, useMemo, useState } from 'react'
import { PayTypes } from '@/assets/define/const'
import Tabs from './tabs'
import { useApi } from '@/hooks'
import type { PayType } from '@/api/community/park/overview'
import { useStyleStore } from '@store/style'

export const tabs = [
  {
    value: 0,
    label: '今日',
  },
  {
    value: 1,
    label: '近7天',
  },
  {
    value: 2,
    label: '近30天',
  },
]

const PayTypePie: React.FC<{
  data?: PayType[]
}> = ({ data }) => {
  const { useParkOverviewApi } = useApi('ParkOverview')
  const { fetchPayStatistics, payTypeStatis } = useParkOverviewApi()

  const [type, setType] = useState(0)
  const [chartData, setChartData] = useState<PayType[]>([])

  const legendData = useMemo(() => {
    if (!data?.length) {
      return PayTypes.map((item) => item.label)
    }

    return data.map((item) => ` ${item.xpos}`)
  }, [data])
  const _data = useMemo(() => {
    if (!chartData?.length) {
      return legendData.map((item) => ({
        name: item,
        value: 0,
      }))
    }
    return chartData.map((item) => ({
      name: ` ${item.xpos}`,
      value: item.flow,
    }))
  }, [chartData, legendData])

  const allNO = useMemo(() => {
    return _data.filter((item) => item.value === 0).length === _data.length
  }, [_data])

  const theme = useStyleStore((state) => state.theme)
  const legendColor = useMemo(() => {
    return theme === 'dark' ? '#ffffffc9' : '#060606'
  }, [theme])

  const legend = useMemo(() => {
    return [
      {
        orient: 'vertical',
        icon: 'circle',
        itemGap: 10,
        itemWidth: 6,
        itemHeight: 6,
        textStyle: {
          fontSize: 14,
          lineHeight: 20,
          color: allNO ? 'rgb(177, 173, 173)' : legendColor,
        },
        selectedMode: !allNO,
        y: 'center',
        left: '80%',
        data: legendData,
      },
    ]
  }, [allNO, legendColor, legendData])

  const option = useMemo(() => {
    return {
      tooltip: {
        show: false,
        trigger: 'item',
        formatter: (param: any) => {
          return param.marker + param.name + '：' + param.value + '元 ' + param.percent + '%'
        },
      },
      legend,
      color: allNO
        ? ['#EBEBEB', '#EBEBEB', '#EBEBEB', '#EBEBEB']
        : ['#EE683B', '#3CBFD5', '#3984F9', '#9984EC'],
      series: [
        {
          name: '',
          type: 'pie',
          radius: ['45%', '65%'],
          center: ['40%', '50%'],
          label: {
            show: true,
            position: 'outside',
            color: legendColor,
            formatter: (params) => {
              return Number(params.value)
            },
          },
          emphasis: {
            label: {
              show: true,
              color: legendColor,
              fontSize: 12,
            },
          },
          labelLine: {
            show: true,
          },
          data: _data,
          silent: allNO,
        },
      ],
    }
  }, [_data, allNO, legend, legendColor])

  useEffect(() => {
    switch (type) {
      case 0:
        if (data?.length) {
          setChartData(data)
        }
        break
      case 1:
      case 2:
        fetchPayStatistics({
          type,
        })
        break

      default:
        setChartData([])
        break
    }
  }, [type, data, fetchPayStatistics])

  useEffect(() => {
    setChartData(payTypeStatis)
  }, [payTypeStatis])

  return (
    <>
      <Tabs
        data={tabs}
        defaultValue={0}
        onChange={setType}
        style={{ top: 28, right: 24 }}
        version={2}
      />
      <Pie option={option} height="84%" />
    </>
  )
}
export default PayTypePie
