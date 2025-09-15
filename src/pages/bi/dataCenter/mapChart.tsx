/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-19 15:13:39
 * @Description: 地图
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import ReactEChartsCore from 'echarts-for-react/lib/core'
import * as echarts from 'echarts/core'
import { MapChart, EffectScatterChart } from 'echarts/charts'
import {
  GridComponent,
  TooltipComponent,
  TitleComponent,
  DatasetComponent,
  GeoComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { geoCoordMap, mapData, projectData } from './mapData'
import chinaMap from '@/assets/json/map/data-china.json'
import styles from './mapChart.module.less'

echarts.use([
  MapChart,
  EffectScatterChart,
  GeoComponent,
  GridComponent,
  TooltipComponent,
  TitleComponent,
  DatasetComponent,
  CanvasRenderer,
])
// @ts-ignore
echarts.registerMap('china', { geoJSON: chinaMap })

function convertData() {
  const res: any[] = []
  for (let i = 0; i < mapData.length; i++) {
    const item = mapData[i]
    const geoCoord = geoCoordMap[item.name]
    if (geoCoord) {
      res.push({
        name: mapData[i].name,
        value: geoCoord.concat(mapData[i].value),
        online: mapData[i].online,
        offline: mapData[i].offline,
        rate: mapData[i].rate,
      })
    }
  }
  return res
}

const option = {
  geo: {
    map: 'china',
    roam: true,
    zoom: 0.8,
    scaleLimit: {
      min: 0.5,
    },
    itemStyle: {
      normal: {
        borderColor: 'rgba(147, 235, 248, 1)',
        borderWidth: 1,
        areaColor: {
          type: 'radial',
          x: 0.5,
          y: 0.5,
          r: 0.8,
          colorStops: [
            {
              offset: 0,
              color: 'rgba(147, 235, 248, 0)', // 0% 处的颜色
            },
            {
              offset: 1,
              color: 'rgba(147, 235, 248, .2)', // 100% 处的颜色
            },
          ],
          globalCoord: false, // 缺省为 false
        },
        shadowColor: 'rgba(128, 217, 248, 1)',
        // shadowColor: 'rgba(255, 255, 255, 1)',
        shadowOffsetX: -2,
        shadowOffsetY: 2,
        shadowBlur: 10,
      },
      emphasis: {
        areaColor: '#389BB7',
        borderWidth: 0,
      },
    },
    label: {
      show: false,
      textStyle: {
        color: '#fff', //地图初始化区域字体颜色
        fontSize: '60%',
        opacity: 1,
        backgroundColor: 'rgba(0,23,11,0)',
      },
    },
    emphasis: {
      //当鼠标放上去  地区区域是否显示名称
      label: {
        show: true,
        textStyle: {
          color: '#000',
          fontSize: '70%',
          backgroundColor: 'rgba(0,23,11,0)',
        },
      },
    },
  },
  tooltip: {
    trigger: 'item',
    formatter: function (data: {
      value: string | number | string[]
      marker: any
      name: any
      data: { online: string; offline: string; rate: string }
    }) {
      if (typeof data.value === 'number') {
        if (!isNaN(data.value)) {
          return (
            data.marker +
            data.name +
            '<br/>项目数：' +
            data.value +
            '<br/>在线项目数：' +
            data.data.online +
            '<br/>离线项目：' +
            data.data.offline +
            '<br/>在线率：' +
            data.data.rate
          )
        }
      } else if (typeof data.value === 'object') {
        return (
          data.marker +
          data.name +
          '<br/>项目数：' +
          data.value[2] +
          '<br/>在线项目数：' +
          data.data.online +
          '<br/>离线项目：' +
          data.data.offline +
          '<br/>在线率：' +
          data.data.rate
        )
      }
    },
    textStyle: {
      align: 'left',
    },
  },
  series: [
    {
      name: '项目',
      type: 'effectScatter',
      coordinateSystem: 'geo',
      // symbol: 'pin',
      showEffectOn: 'render',
      // rippleEffect: {
      //     brushType: 'stroke'
      // },
      hoverAnimation: true,
      symbolSize: function (val: number[]) {
        return val[2] / 5
      },
      opacity: 1,
      label: {
        show: false,
        formatter: '{b}',
      },
      itemStyle: {
        normal: {
          color: '#ddb926',
          borderWidth: 1,
          borderColor: '#91e6ff',
        },
      },
      data: convertData(),
      zlevel: 1,
    },
    {
      name: '项目',
      type: 'map',
      geoIndex: 0,
      itemStyle: {
        normal: {
          label: {
            show: false,
            textStyle: {
              color: '#fff', //地图初始化区域字体颜色
              fontSize: '90%',
              opacity: 1,
              backgroundColor: 'rgba(0,23,11,0)',
            },
          },
          areaColor: '#389BB7',
          borderWidth: 0.4,
          borderColor: '#91e6ff',
        },
        emphasis: {
          label: {
            show: true,
            textStyle: {
              color: '#000',
              fontSize: '60%',
              backgroundColor: 'rgba(0,23,11,0)',
            },
          },
        },
      },
      data: projectData,
    },
  ],
}
const _MapChart: React.FC = () => {
  return (
    <div className={styles.map}>
      <ReactEChartsCore
        echarts={echarts}
        option={option}
        notMerge={true}
        lazyUpdate={true}
        style={{
          width: '100vw',
          height: '100vh',
        }}
      />
    </div>
  )
}
export default _MapChart
