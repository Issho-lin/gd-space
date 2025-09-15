/*
 * @Author: liuyue
 * @Date: 2022-05-27 09:20:30
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-19 16:33:29
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import ReactEChartsCore from 'echarts-for-react/lib/core'
import * as echarts from 'echarts/core'
import { EffectScatterChart } from 'echarts/charts'
import {
  GridComponent,
  TooltipComponent,
  TitleComponent,
  DatasetComponent,
  GeoComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import chinaMap from '@/assets/json/map/data-china.json'
import { genHtml } from '@/components/charts/basicTooltip'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { EChartsType } from 'echarts'
import styles from './mapChart.vw.module.less'
// import { useModel } from 'umi'
import { useApi } from '@/hooks'
import { useEmitter } from './hooks/useOrgApi'
import { useUserResStore } from '@store/user'

echarts.use([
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

const regions = [
  {
    name: '广东省',
    itemStyle: {
      areaColor: 'rgba(141, 154, 172, 1)',
    },
  },
  {
    name: '湖北省',
    itemStyle: {
      areaColor: 'rgba(141, 154, 172, 1)',
    },
  },
  {
    name: '河北省',
    itemStyle: {
      areaColor: 'rgba(141, 154, 172, 1)',
    },
  },
  {
    name: '青海省',
    itemStyle: {
      areaColor: 'rgba(141, 154, 172, 1)',
    },
  },
  {
    name: '吉林省',
    itemStyle: {
      areaColor: 'rgba(141, 154, 172, 1)',
    },
  },
  {
    name: '江西省',
    itemStyle: {
      areaColor: 'rgba(140, 153, 171, 1)',
    },
  },
  {
    name: '甘肃省',
    itemStyle: {
      areaColor: 'rgba(140, 153, 171, 1)',
    },
  },
  {
    name: '西藏自治区',
    itemStyle: {
      areaColor: 'rgba(140, 153, 171, 1)',
    },
  },
  {
    name: '黑龙江省',
    itemStyle: {
      areaColor: 'rgba(140, 153, 171, 1)',
    },
  },
  {
    name: '四川省',
    itemStyle: {
      areaColor: 'rgba(140, 153, 171, 1)',
    },
  },
  {
    name: '辽宁省',
    itemStyle: {
      areaColor: 'rgba(140, 153, 171, 1)',
    },
  },
  {
    name: '河南省',
    itemStyle: {
      areaColor: 'rgba(146, 160, 176, 1)',
    },
  },
  {
    name: '湖南省',
    itemStyle: {
      areaColor: 'rgba(146, 160, 176, 1)',
    },
  },
  {
    name: '贵州省',
    itemStyle: {
      areaColor: 'rgba(146, 160, 176, 1)',
    },
  },
  {
    name: '江苏省',
    itemStyle: {
      areaColor: 'rgba(146, 160, 176, 1)',
    },
  },
]

const MapChart: React.FC<{ type: number; getData?: (data: any) => void }> = ({ type, getData }) => {
  const ins = useRef<EChartsType>()

  const [mapInst, setMapInst] = useState<any>()
  const [option, setOption] = useState<any>()
  const [viewType, setViewType] = useState('country')
  const [update] = useEmitter()

  // const { fetchUserResOrg, curOrg } = useModel('useOrgRes')
  const { getUserRes, curOrg } = useUserResStore()
  const { useIocOrgInfoApi } = useApi('IOC')
  const { fetchIocOrgInfo, projectList, orgList, projectSum, clientSum } = useIocOrgInfoApi()

  const { useDispatchChangeOrgApi } = useApi('Common')
  const { dispatchChangeOrg } = useDispatchChangeOrgApi()

  const updata = useCallback(() => {
    getUserRes()
  }, [getUserRes])

  useEffect(() => {
    if (!curOrg.orgId || curOrg.orgType === '0') {
      return
    }
    console.log(update)
    fetchIocOrgInfo({ orgId: curOrg.orgId })
  }, [curOrg.orgId, curOrg.orgType, fetchIocOrgInfo, update])

  useEffect(() => {
    getData?.({
      orgList,
      projectSum,
      clientSum,
    })
  }, [clientSum, getData, orgList, projectSum])

  //全国地图
  const countryOption = useMemo(() => {
    const countryProjData: any = []
    if (projectList && projectList.length !== 0) {
      projectList.forEach((item: any) => {
        countryProjData.push({
          name: item.projectName,
          value: [item.longitude, item.latitude].concat(item.provinceCode),
          projectArea: item.projectArea,
          regionInfo: item.regionInfo,
          managerName: item.managerName,
          provinceCode: item.provinceCode,
          orgId: item.projectId,
        })
      })
    }

    return {
      grid: {
        // show: true,
        right: '10%',
        top: 5,
        bottom: '10%',
        left: '10%',
      },
      geo: [
        {
          show: true,
          zlevel: 1,
          map: 'china',
          roam: false,
          zoom: 1.15,
          selectedMode: false,
          layoutCenter: ['50%', '50%'],
          layoutSize: '100%',
          label: {
            normal: {
              //静态的时候展示样式
              show: true, //是否显示地图省份得名称
              textStyle: {
                color: 'rgba(75, 94, 119, 1)',
                fontSize: 8,
                fontFamily: 'Arial',
              },
            },
            emphasis: {
              //动态展示的样式
              color: '#000',
            },
          },
          blur: {
            label: { show: true, color: '#000' },
          },
          itemStyle: {
            normal: {
              label: {
                show: true,
                color: '#ccc',
              },
              color: '#ccc',
              borderColor: 'rgba(159, 219, 238, 1)',
              borderWidth: 1.5,
              areaColor: {
                type: 'linear-gradient',
                x: 0,
                y: 1000,
                x2: 0,
                y2: 0,
                colorStops: [
                  {
                    offset: 0.5,
                    color: '#9AA1B5', // 0% 处的颜色
                  },
                  {
                    offset: 1,
                    color: '#9EA7B7', // 100% 处的颜色
                  },
                ],
                global: true, // 缺省为 false
              },
            },
            emphasis: {
              label: {
                show: true,
                color: '#ccc',
              },
              borderWidth: 2,
              borderColor: 'rgba(159, 219, 238, 1)',
              shadowColor: 'rgba(148, 194, 255, 1)',
              shadowBlur: 10,
              textStyle: {
                color: '#fff',
                fontSize: 12,
                backgroundColor: 'transparent',
              },
              areaColor: '#42B4DB',
            },
            select: {
              disabled: false,
            },
          },
          regions: regions,
          tooltip: {
            trigger: 'item',
            padding: 0,
            borderWidth: 0,
            formatter: function (data: {
              value: string | number | string[]
              marker: any
              name: any
              data: { projectArea: string; regionInfo: string; managerName: string }
            }) {
              if (typeof data.value === 'object') {
                const items = [
                  {
                    label: '项目面积',
                    value: data?.data?.projectArea || '--',
                    unit: data?.data?.projectArea ? '㎡' : '',
                  },
                  { label: '项目地址', value: data?.data?.regionInfo || '--' },
                  { label: '项目负责人', value: data?.data?.managerName || '--' },
                ]
                return genHtml({ title: data.name, items, version: 2 })
              }
            },
          },
        },
        {
          //底层一圈高亮的图层
          map: 'china',
          zlevel: -1,
          roam: false,
          zoom: 1.15,
          selectedMode: false,
          layoutCenter: ['50%', '50%'],
          layoutSize: '100%',
          itemStyle: {
            normal: {
              borderColor: '#42ADF3',
              borderWidth: 0,
              shadowColor: 'rgba(148, 194, 255, 0.6)',
              shadowBlur: 0,
              // areaColor: 'rgba(29,85,139,.6)',
            },
          },
          label: {
            normal: {
              //静态的时候展示样式
              show: false, //是否显示地图省份得名称
              textStyle: {
                color: '#fff',
                fontSize: 12,
                fontFamily: 'Arial',
              },
            },
            emphasis: {
              //动态展示的样式
              show: false,
              color: '#fff',
            },
          },
        },
        {
          type: 'map',
          map: 'china',
          zlevel: -2,
          roam: false,
          zoom: 1.15,
          selectedMode: false,
          layoutCenter: ['50%', '52.5%'],
          layoutSize: '100%',
          silent: true,
          itemStyle: {
            normal: {
              borderColor: '#3E4A67',
              shadowColor: 'rgba(7, 65, 117,0)',
              shadowOffsetY: 15,
              shadowBlur: 8,
              areaColor: '#3E4A67',
            },
          },
        },
      ],
      series: [
        {
          name: '项目',
          type: 'effectScatter',
          coordinateSystem: 'geo',
          effectType: 'ripple',
          showEffectOn: 'render',
          rippleEffect: {
            brushType: 'stroke',
            scale: 5,
          },
          hoverAnimation: true,
          symbolSize: 12,
          opacity: 1,
          label: {
            show: false,
            formatter: '{b}',
          },
          itemStyle: {
            normal: {
              color: 'rgba(255, 168, 60, 1)', // '#ddb926'
              borderWidth: 1,
              borderColor: '#91e6ff', //'#91e6ff',
            },
          },
          data: countryProjData,
          zlevel: 1,
        },
      ],
      tooltip: {
        show: true,
      },
    }
  }, [projectList])

  useEffect(() => {
    if (viewType === 'country') {
      setOption(countryOption)
    }
  }, [countryOption, viewType])

  //省份地图
  const loadMap = useCallback(
    (mapName, mapJson, _provinceDate, areaCode) => {
      const provinceProjData: any = []
      const list =
        projectList?.filter(
          (item: any) => parseInt(item.provinceCode, 10) === parseInt(areaCode, 10),
        ) || []

      if (list && list.length !== 0) {
        list.forEach((item: any) => {
          provinceProjData.push({
            name: item.projectName,
            value: [item.longitude, item.latitude].concat(item.provinceCode),
            projectArea: item.projectArea,
            regionInfo: item.regionInfo,
            managerName: item.managerName,
            provinceCode: item.provinceCode,
            orgId: item.projectId,
          })
        })
      }

      ins.current?.clear()
      // @ts-ignore
      echarts.registerMap(mapName || '', mapJson) //把geoJson数据注入echarts
      const options = {
        geo: [
          {
            map: mapName,
            roam: false,
            zoom: 0.9,
            layoutCenter: ['50%', '50%'],
            layoutSize: '100%',
            label: {
              normal: {
                show: true,
                textStyle: {
                  color: 'rgba(113, 127, 145, 1)',
                  fontSize: 30,
                  fontFamily: 'Arial',
                },
              },
              emphasis: {
                color: 'rgba(113, 127, 145, 1)',
              },
            },
            blur: {
              label: { show: true, color: '#000' },
            },
            itemStyle: {
              normal: {
                label: {
                  show: true,
                  color: '#ccc',
                },
                color: '#ccc',
                borderColor: 'rgba(159, 219, 238, 1)',
                borderWidth: 1.5,
                areaColor: {
                  type: 'linear-gradient',
                  x: 0,
                  y: 1000,
                  x2: 0,
                  y2: 0,
                  colorStops: [
                    {
                      offset: 0.5,
                      color: '#9AA1B5', // 0% 处的颜色
                    },
                    {
                      offset: 1,
                      color: '#9EA7B7', // 100% 处的颜色
                    },
                  ],
                  global: true, // 缺省为 false
                },
              },
              emphasis: {
                label: {
                  show: true,
                  textStyle: {
                    color: 'rgba(113, 127, 145, 1)',
                  },
                },
                borderWidth: 2,
                borderColor: 'rgba(159, 219, 238, 1)',
                shadowColor: 'rgba(148, 194, 255, 1)',
                shadowBlur: 10,
                areaColor: {
                  type: 'linear-gradient',
                  x: 0,
                  y: 1000,
                  x2: 0,
                  y2: 0,
                  colorStops: [
                    {
                      offset: 0.5,
                      color: '#9AA1B5', // 0% 处的颜色
                    },
                    {
                      offset: 1,
                      color: '#9EA7B7', // 100% 处的颜色
                    },
                  ],
                  global: true, // 缺省为 false
                },
              },
            },
            tooltip: {
              trigger: 'item',
              padding: 0,
              borderWidth: 0,
              formatter: function (data: {
                value: string | number | string[]
                marker: any
                name: any
                data: { projectArea: string; regionInfo: string; managerName: string }
              }) {
                if (typeof data.value === 'object') {
                  const items = [
                    {
                      label: '项目面积',
                      value: data?.data?.projectArea || '--',
                      unit: data?.data?.projectArea ? '㎡' : '',
                    },
                    { label: '项目地址', value: data?.data?.regionInfo || '--' },
                    { label: '项目负责人', value: data?.data?.managerName || '--' },
                  ]
                  return genHtml({ title: data.name, items, version: 2 })
                }
              },
            },
          },
          {
            type: 'map',
            map: mapName,
            zlevel: -2,
            roam: false,
            zoom: 0.9,
            selectedMode: false,
            layoutCenter: ['50%', '52.5%'],
            layoutSize: '100%',
            silent: true,
            itemStyle: {
              normal: {
                borderColor: '#3E4A67',
                shadowColor: 'rgba(7, 65, 117,0)',
                shadowOffsetY: 15,
                shadowBlur: 8,
                areaColor: '#3E4A67',
              },
            },
          },
        ],
        series: [
          {
            name: '项目',
            type: 'effectScatter',
            coordinateSystem: 'geo',
            showEffectOn: 'render',
            rippleEffect: {
              brushType: 'stroke',
              scale: 5,
            },
            hoverAnimation: true,
            symbolSize: 15,
            opacity: 1,
            label: {
              show: false,
              formatter: '{b}',
            },
            itemStyle: {
              normal: {
                color: 'rgba(255, 168, 60, 1)', // '#ddb926'
                borderWidth: 1,
                borderColor: '#91e6ff', //'#91e6ff',
              },
            },
            data: provinceProjData,
            zlevel: 1,
          },
        ],
        tooltip: {
          show: true,
        },
      }

      console.log(projectList, 'projectList')

      console.log(provinceProjData, 'provinceProjData')

      setOption(options)
      setViewType('province')
    },
    [projectList],
  )

  //通过DistrictExplorer将数据转换为geojson文件格式
  const loadMapData = useCallback(
    (areaCode, provinceDate) => {
      AMapUI.loadUI(['geo/DistrictExplorer'], (DistrictExplorer) => {
        // @ts-ignore
        const districtExplorer = (window.districtExplorer = new DistrictExplorer({
          eventSupport: true,
          map: mapInst,
        }))

        districtExplorer.loadAreaNode(areaCode, (error: any, areaNode: any) => {
          if (error) {
            console.error(error)
            return
          }

          const mapJson = {
            type: 'FeatureCollection',
            features: [areaNode.getParentFeature()],
          }
          const mapName = areaNode.getParentFeature()?.properties?.name
          loadMap(mapName, mapJson, provinceDate, areaCode)
        })
      })
    },
    [loadMap, mapInst],
  )

  const onChartClick = useCallback(
    (p) => {
      //全国点击省份
      if (p.componentType && p.componentType === 'geo') {
        // @ts-ignore
        AMap.plugin(['AMap.DistrictSearch'], function () {
          // @ts-ignore
          const district = new AMap.DistrictSearch({
            extensions: 'all',
            level: 'province',
          })
          district.search(p.name, function (status: any, result: any) {
            if (
              !result ||
              JSON.stringify(result) === '{}' ||
              !result.districtList ||
              !result.districtList.length
            ) {
              return
            }

            const { level, name, adcode } = result.districtList[0]

            const provinceDate = [
              {
                name: name,
                value: Math.random() * 100,
                cityCode: adcode,
                level: level,
              },
            ]

            console.log(name, adcode)

            loadMapData(adcode, provinceDate)
          })
        })
      }

      //点击项目
      if (p.componentSubType && p.componentSubType === 'effectScatter') {
        dispatchChangeOrg({ orgId: p.data.orgId, orgType: '0' }, () => {
          updata()
        })
      }
    },
    [dispatchChangeOrg, loadMapData, updata],
  )

  useEffect(() => {
    const map = new AMap.Map('chart_contanier', {
      mapStyle: 'amap://styles/8998203089b7e7bfc407df95f9ca1ad0',
      zooms: [10, 18],
      touchZoom: true,
      resizeEnable: true,
    })
    setMapInst(map)
  }, [])

  const gotoChina = useCallback(() => {
    ins.current?.clear()
    // @ts-ignore
    echarts.registerMap('china', { geoJSON: chinaMap })
    setOption(countryOption)
    setViewType('country')
  }, [countryOption])

  useEffect(() => {
    gotoChina()
  }, [curOrg, gotoChina])

  return (
    <div
      className={styles.mapChart}
      style={{ opacity: type !== 0 ? 1 : 0, zIndex: type !== 0 ? 2 : 1 }}
    >
      <div id="chart_contanier" style={{ opacity: 0 }} />
      {option && (
        <ReactEChartsCore
          ref={(e) => (ins.current = e?.getEchartsInstance())}
          echarts={echarts}
          option={option}
          notMerge={true}
          lazyUpdate={true}
          style={{
            width: '57.7vw',
            height: '38vw',
            left: '21vw',
            top: '4vw',
          }}
          onEvents={{ click: onChartClick }}
        />
      )}
      <div
        className={styles.gotoChina}
        onClick={gotoChina}
        style={{ display: viewType === 'province' ? 'block' : 'none' }}
      >
        <div className={styles.icon} /> 返回全国地图
      </div>
    </div>
  )
}

export default MapChart
