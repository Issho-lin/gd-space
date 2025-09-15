/*
 * @Author: liuyue
 * @Date: 2023-02-14 10:28:47
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-04 09:16:49
 * @Description: 集成系统-客流统计-进出口设备统计
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { BarChart } from '@/components/charts'
import { useApi } from '@/hooks'
import { Empty } from '@/components'
import { useEffect, useMemo, useState } from 'react'
import Tabs from './tabs'
import { useColor } from './hook'
import { genHtml } from '@/components/charts/basicTooltip'

const Pie: React.FC<{ projectId: any; businessCode: string }> = ({ projectId, businessCode }) => {
  const [active, setActive] = useState(1)

  const {
    Running: { useDeviceGroupApi },
  } = useApi('Buildings')
  const { deviceGroup, fetchDeviceGroup } = useDeviceGroupApi()

  useEffect(() => {
    if (!projectId || !businessCode) {
      return
    }
    fetchDeviceGroup({
      projectId: projectId,
      type: active,
      businessCode: businessCode,
    })
  }, [active, businessCode, fetchDeviceGroup, projectId])

  const color = useColor()

  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'item',
        // formatter: '{b} : {c} ({d}%)',
        padding: 0,
        formatter: (params: any) => {
          console.log(params)
          return genHtml({
            title: params.axisValueLabel,
            items: [
              {
                label: params.seriesName,
                value: `${params.value}（${params.percent}%）`,
              },
            ],
          })
        },
      },
      grid: {
        left: '10%',
        right: '10%',
        top: '20%',
        bottom: '10%',
        containLabel: true,
      },
      series: [
        {
          name: '分项电量统计',
          type: 'pie',
          radius: [0, 100],
          center: ['50%', '50%'],
          roseType: 'area',
          itemStyle: {
            borderRadius: 0,
            borderColor: '#fff',
            borderWidth: 3,
          },
          label: {
            position: 'outside',
            formatter: '{per|{d}%}\n{b|{b}}',
            rich: {
              per: {
                fontSize: 16,
                color: '#EA5532',
                fontWeight: 600,
                lineHeight: 26,
              },
              b: {
                fontSize: 12,
                color: color.yAxisLabel,
                fontWeight: 400,
              },
            },
          },
          labelLine: {
            show: true,
            lineStyle: {
              color: color.yAxisLine,
            },
          },
          data: deviceGroup,
        },
      ],
      color: ['#71A8FD', '#A6A8FF', '#F78363', '#6CD4E5', '#BFE1FF'],
    }
  }, [color, deviceGroup])
  return (
    <>
      <Tabs onChange={setActive} />
      {!deviceGroup?.length ? (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            height: '100%',
          }}
        >
          <Empty width={150} />
        </div>
      ) : (
        <BarChart option={option} height="92%" />
      )}
    </>
  )
}

export default Pie
