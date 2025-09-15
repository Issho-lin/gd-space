/*
 * @Author: linqibin
 * @Date: 2022-03-22 14:45:14
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-26 10:25:39
 * @Description: 智慧车行-停车概览（新版）- 财务收入数据统计
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Pie } from '@/components/charts'
import { useMemo } from 'react'
import { useStyleStore } from '@store/style'

type PropsType = {
  data: {
    payTotal?: string
    tempPay?: string
    monthCardPay?: string
  }
}

const ParkFinanceStatis: React.FC<PropsType> = ({ data }) => {
  const legendData = useMemo(() => {
    return ['月卡', '临停']
  }, [])

  const allNO = useMemo(() => {
    return Number(data.payTotal) === 0
  }, [data.payTotal])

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
        y: '28%',
        left: 'center',
        data: legendData,
        formatter: (name) => {
          return `${name} ${name === '月卡' ? data.monthCardPay : data.tempPay}`
        },
      },
    ]
  }, [allNO, data.monthCardPay, data.tempPay, legendColor, legendData])

  const option = useMemo(() => {
    return {
      tooltip: {
        show: false,
        trigger: 'item',
        formatter: (param: any) => {
          return param.marker + param.name + '：' + param.value + '元 ' + param.percent + '%'
        },
      },
      title: {
        show: true,
        text: `${data.payTotal}`,
        subtext: '今日收入（元）',
        y: '76%',
        x: 'center',
        textStyle: {
          fontSize: '26',
          fontWeight: 600,
          color: theme === 'dark' ? '#FFFFFF' : '#1F1F1F',
        },
        subtextStyle: {
          fontSize: 13,
          color: theme === 'dark' ? '#ffffffc9' : '#171717',
        },
      },
      legend,
      color: allNO ? ['#EBEBEB', '#EBEBEB'] : ['#A39DF7', '#3cbfd5'],
      series: [
        {
          name: '',
          type: 'pie',
          radius: ['48%', '60%'],
          center: ['50%', '40%'],
          label: {
            show: false,
            position: 'center',
          },
          emphasis: {
            label: {
              show: false,
            },
          },
          labelLine: {
            show: false,
          },
          data: [
            { name: '月卡', value: data.monthCardPay },
            { name: '临停', value: data.tempPay },
          ],
          silent: true,
        },
      ],
    }
  }, [data, allNO, legend, theme])
  return <Pie option={option} height="100%" />
}
export default ParkFinanceStatis
