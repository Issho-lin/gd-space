/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-19 11:03:32
 * @Description: 饼图
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import ReactEChartsCore from 'echarts-for-react/lib/core'
import * as echarts from 'echarts/core'
import { PieChart, CustomChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { useResize } from '@hooks'
import { useRef } from 'react'
import type { EChartsType } from 'echarts/types/dist/echarts'

echarts.use([
  PieChart,
  CustomChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  CanvasRenderer,
])

const _PieChart: React.FC<{
  option: any
  height: string
  width?: string
  getInstance?: (instance?: EChartsType) => void
}> = ({ option, height, width = '100%', getInstance }) => {
  const instance = useRef<EChartsType>()

  useResize(() => {
    instance.current?.resize()
  })

  return (
    <ReactEChartsCore
      echarts={echarts}
      option={option}
      notMerge={true}
      lazyUpdate={true}
      ref={(e) => {
        instance.current = e?.getEchartsInstance()
        instance.current?.resize()
        getInstance?.(instance.current)
      }}
      style={{
        height,
        width,
      }}
    />
  )
}
export default _PieChart
