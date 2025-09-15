/*
 * @Author: liuyue
 * @Date: 2022-05-10 08:45:32
 * @LastEditors: liuyue
 * @LastEditTime: 2022-07-11 18:13:11
 * @Description: 设备数态势
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useMemo, useState } from 'react'
import { BarChart, Pie } from '@/components/charts'
import { genHtml } from '@/components/charts/basicTooltip'
import Tabs from '@/pages/community/park/overview/tabs'
import { useApi, useResize } from '@/hooks'
import { Icon } from '@/components'
import { Empty } from '@/components'
import { useStyleStore } from '@store/style'
// import { useModel } from 'umi'

const tabs = [
  {
    value: 3,
    label: '今日',
  },
  {
    value: 2,
    label: '本月',
  },
  {
    value: 1,
    label: '本年',
  },
]

const chartsColor = {
  darker: {
    pieColor: ['rgba(70, 185, 238, 1)', 'rgba(64, 72, 108, 1)'],
    pielabel: '#EFEFEF',
    pielegendColor: '#EFEFEF',
    barLabelN: 'rgba(132, 143, 193, 1)',
    barLabelP: '#EFEFEF',
    barSeries1: 'rgba(70, 185, 238, 1)',
    barSeries2: 'rgba(55, 111, 236, 1)',
    barLabel: 'rgba(132, 143, 193, 1)',
  },
  whiter: {
    pieColor: ['rgba(240, 101, 72, 1)', 'rgba(218, 218, 218, 1)'],
    pielabel: '#3C3C3C',
    pielegendColor: '#3C3C3C',
    barLabelN: 'rgba(92, 140, 203, 1)',
    barLabelP: 'rgba(64, 62, 62, 1)',
    barSeries1: 'rgba(92, 140, 203, 1)',
    barSeries2: 'rgba(129, 192, 233, 1)',
    barLabel: '#fff',
  },
}

const DeviceStatistics: React.FC<{
  deviceData: any
}> = ({ deviceData }) => {
  const { buildstyle } = useStyleStore()
  const { useTotalEnergyDeviceTypeDescAPi } = useApi('BuildingOverview')
  const { totalEnergyDeviceTypeDesc, FetchTotalEnergyDeviceTypeDesc } =
    useTotalEnergyDeviceTypeDescAPi() //设备分类数量

  const [size] = useResize()
  const [type, setType] = useState(3)

  useEffect(() => {
    FetchTotalEnergyDeviceTypeDesc({ type })
  }, [FetchTotalEnergyDeviceTypeDesc, type])

  const data = useMemo(() => {
    const obj = { xAxis: [] as string[], yAxis: [] as number[], zAxis: [] as number[] }
    obj.xAxis = totalEnergyDeviceTypeDesc
      ?.map((item: any) => {
        return item.deviceTypeName
      })
      .reverse()

    obj.yAxis = totalEnergyDeviceTypeDesc
      ?.map((item: any) => {
        return item.deviceTypeCount
      })
      .reverse()

    obj.zAxis = totalEnergyDeviceTypeDesc
      ?.map(() => {
        return 0
      })
      .reverse()

    return obj
  }, [totalEnergyDeviceTypeDesc])

  const option = useMemo(() => {
    return {
      grid: {
        left: '110px',
        right: size < 1400 ? '13%' : '13%',
        top: '10%',
        bottom: '26%',
        //containLabel: true,
      },
      textStyle: {
        fontSize: '95%',
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          animation: false,
        },
        padding: 0, // 默认padding重置为0
        formatter: (params: any) => {
          const { name, value, seriesName, color } = params[0]
          let items: any[] = []
          if (params[1]) {
            items = [
              { label: seriesName, value: value, pointColor: color },
              { label: params[1].seriesName, value: params[1].value, pointColor: params[1].color },
            ]
          } else {
            items = [{ label: seriesName, value: value, pointColor: color }]
          }

          return genHtml({ title: name, items })
        },
      },
      xAxis: [
        {
          type: 'value',
          splitLine: {
            show: false, //分隔线
          },
          axisLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
          axisPointer: {
            type: 'none',
          },
          axisLabel: {
            show: false,
          },
        },
      ],
      yAxis: [
        {
          type: 'category',
          axisLabel: {
            show: true,
            color: '#3C3C3C',
            fontSize: 14,
            formatter: function (value: any, index: any) {
              return `{n|${totalEnergyDeviceTypeDesc.length - index}}` + `{p|${value}}`
            },
            rich: {
              n: {
                width: 15,
                fontSize: 12,
                align: 'left',
                color: chartsColor[buildstyle].barLabelN,
                verticalAlign: 'middle',
              },
              p: {
                width: 85,
                fontSize: 12,
                align: 'left',
                color: chartsColor[buildstyle].barLabelP,
                verticalAlign: 'middle',
              },
            },
          },
          axisLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
          data: data.xAxis,
        },
      ],
      series: [
        {
          name: '物联设备',
          type: 'bar',
          barWidth: 10,
          stack: 'total',
          itemStyle: {
            color: chartsColor[buildstyle].barSeries1,
          },
          data: data.yAxis,
          showBackground: false,
          label: {
            show: true,
            position: 'outside',
            verticalAlign: 'middle',
            align: 'center',
            offset: [0, 2],
            color: chartsColor[buildstyle].barLabel,
            formatter: function (params: any) {
              return params.value
            },
          },
          labelLayout(params: any) {
            return {
              x: '92%',
              y: params.rect.y + params.rect.height / 2,
            }
          },
        },
        {
          name: '非物联设备',
          type: 'bar',
          barWidth: 10,
          stack: 'total',
          itemStyle: {
            color: chartsColor[buildstyle].barSeries2,
          },
          data: data.zAxis,
          showBackground: false,
          label: {
            show: false,
            position: 'outside',
            verticalAlign: 'middle',
            align: 'center',
            offset: [0, 2],
            color: chartsColor[buildstyle].barLabel,
            formatter: function (params: any) {
              return params.value
            },
          },
          labelLayout(params: any) {
            return {
              x: '92%',
              y: params.rect.y + params.rect.height / 2,
            }
          },
        },
      ],
      legend: {
        show: true,
        left: '0',
        bottom: '13%',
        icon: 'rect',
        itemWidth: 10,
        itemHeight: 10,
        itemGap: 44,
        selectedMode: false,
        textStyle: {
          color: '#EFEFEF',
        },
      },
    }
  }, [buildstyle, data.xAxis, data.yAxis, data.zAxis, size, totalEnergyDeviceTypeDesc])

  const pieTotal = useMemo(() => {
    let num = 0
    deviceData?.map((item: any) => {
      num += item.value
    })
    return num
  }, [deviceData])

  const pieOption = useMemo(() => {
    return {
      tooltip: {
        trigger: 'item',
        padding: 0,
        borderWidth: 0,
        confine: true,
        formatter: (param: any) => {
          const { name, value, color } = param
          const items = [{ label: name, value: value, pointColor: color }]
          return genHtml({ items })
        },
      },
      legend: {
        left: size < 1450 ? '8%' : '11%',
        top: size < 1450 ? '58%' : '64%',
        orient: 'vertical',
        icon: 'circle',
        itemHeight: 6,
        itemWidth: 6,
        itemGap: 16,
        width: 200,
        textStyle: {
          fontSize: 12,
          rich: {
            n: {
              width: 60,
              fontSize: 12,
              align: 'left',
              color: chartsColor[buildstyle].pielegendColor,
            },
            p: {
              width: 40,
              fontSize: 12,
              align: 'right',
              color: chartsColor[buildstyle].pielegendColor,
            },
          },
        },
        formatter: (name: any) => {
          const value = deviceData?.filter((item: any) => item.name === name)[0].value
          return `{n|${name}}` + `{p|${value}}`
        },
      },
      color: chartsColor[buildstyle].pieColor,
      series: [
        {
          name: '',
          type: 'pie',
          radius: size < 1300 ? ['39%', '55%'] : size < 1450 ? ['35%', '50%'] : ['28%', '37%'],
          center: size < 1300 ? ['42%', '32%'] : size < 1450 ? ['39%', '32%'] : ['31%', '34%'],
          label: {
            show: true,
            position: 'center',
            formatter: `{per|${pieTotal}}\n{b|设备总数} `,
            rich: {
              per: {
                fontSize: 16,
                color: chartsColor[buildstyle].pielabel,
                fontWeight: 600,
                lineHeight: 22,
              },
              b: {
                fontSize: 12,
                color: chartsColor[buildstyle].pielabel,
                fontWeight: 400,
              },
            },
          },
          labelLine: {
            show: false,
          },
          data: deviceData,
        },
      ],
    }
  }, [buildstyle, deviceData, pieTotal, size])

  return (
    <div style={{ position: 'relative', padding: '0 24px', display: 'flex', height: '90%' }}>
      <div className="left" style={{ width: '35%', height: '90%', marginTop: '30px' }}>
        <div className="subTitle">设备实时状态</div>
        <Pie option={pieOption} height={'100%'} width="100%" />
      </div>

      <div className="right" style={{ width: '65%', marginTop: '30px' }}>
        <div className="subTitle" style={{ position: 'relative' }}>
          <div>
            设备分类数量
            <span className="level" style={{ marginLeft: '10px' }}>
              <Icon name="rising" color="rgba(255, 102, 0, 1)" /> TOP 6
            </span>
          </div>
          <Tabs data={tabs} defaultValue={3} onChange={setType} style={{ position: 'relative' }} />
        </div>
        {data?.xAxis?.length !== 0 && <BarChart option={option} height="100%" width="100%" />}
        {data?.xAxis?.length === 0 && <Empty />}
      </div>
    </div>
  )
}
export default DeviceStatistics
