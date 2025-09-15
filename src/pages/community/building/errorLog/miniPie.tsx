/*
 * @Author: liuyue
 * @Date: 2022-04-27 14:46:06
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 16:50:58
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo } from 'react'
import { Pie } from '@/components/charts'
import { useStyleStore } from '@store/style'
// import { useModel } from 'umi'

const MiniPie: React.FC<{ pieData: any }> = ({ pieData }) => {
  const { buildstyle } = useStyleStore()
  const pieOption = useMemo(() => {
    return {
      tooltip: {
        trigger: 'item',
        padding: 0,
        borderWidth: 0,
        show: false,
      },
      legend: {
        left: buildstyle === 'darker' ? '50%' : '30%',
        top: 'center',
        orient: 'horizontal',
        icon: 'circle',
        itemHeight: 5,
        itemWidth: 5,
        itemGap: 12,
        width: 90,
        formatter: (name: any) => {
          const value = pieData.filter((item: any) => item.name === name)[0].value
          return name + ' ' + value
        },
        textStyle: {
          fontSize: 12,
          color: buildstyle === 'darker' ? '#FFFFFF' : '#757171',
        },
      },
      color: ['#85B7D7', '#FFAD40', '#FB612A', '#F02222'],
      series: [
        {
          name: '',
          type: 'pie',
          radius: ['40%', '60%'],
          center: [buildstyle === 'darker' ? '25%' : '16%', '50%'],
          label: {
            show: false,
          },
          labelLine: {
            show: false,
          },
          data: pieData,
        },
      ],
    }
  }, [buildstyle, pieData])
  return (
    <div>
      <Pie option={pieOption} height="100%" width="100%" />
    </div>
  )
}
export default MiniPie
