/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-03 18:38:53
 * @Description: 饼图
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import ReactEChartsCore from 'echarts-for-react/lib/core'
import * as echarts from 'echarts/core'
import { SankeyChart, CustomChart } from 'echarts/charts'
import { TitleComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import type { EChartsType } from 'echarts'

echarts.use([SankeyChart, CustomChart, TitleComponent, CanvasRenderer])

const _SankeyChart: React.FC<{
  option: any
  height: string
  width?: string
  getInstance?: (instance: EChartsType) => void
}> = ({ option, height, width = '100%', getInstance }) => {
  return (
    <ReactEChartsCore
      echarts={echarts}
      option={option}
      notMerge={true}
      lazyUpdate={true}
      ref={(e) => {
        e?.getEchartsInstance().resize()
        if (e) {
          const instance = e.getEchartsInstance()
          getInstance?.(instance)
        }
      }}
      style={{
        height,
        width,
      }}
    />
  )
}
export default _SankeyChart
