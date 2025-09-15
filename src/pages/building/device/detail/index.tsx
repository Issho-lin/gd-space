/*
 * @Author: linqibin
 * @Date: 2023-12-01 15:37:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-07 15:12:27
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import DetailLayout from '@/layouts/detail'
import { Tabs } from 'antd'
import { useEffect, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import BasicInfo from './basic'
import AlarmInfo from './alarm'
import DeviceInfo from './device'
import { useApi, useLocation } from '@/hooks'
import DynamicUPS from './dynamic/ups'
import DynamicPower from './dynamic/power'
import DynamicAir from './dynamic/air'

const DeviceDetail: React.FC = () => {
  const params = useParams<{ id: string }>()
  const { query } = useLocation()

  const {
    Device: { useDeviceDataApi },
  } = useApi('Buildings')
  const { getDeviceDetail, deviceDetail, devDetailLoading } = useDeviceDataApi()

  useEffect(() => {
    if (!params.id) {
      return
    }
    getDeviceDetail({ id: params.id })
  }, [getDeviceDetail, params.id])

  const DeviceData = useMemo(() => {
    switch (query.deviceType) {
      case 'machine_dynamic_ups':
        return DynamicUPS
      case 'machine_dynamic_distributing':
        return DynamicPower
      case 'machine_dynamic_air':
        return DynamicAir
      default:
        return DeviceInfo
    }
  }, [query.deviceType])
  return (
    <DetailLayout
      title="详情"
      bordered={false}
      subTitle={<h3 style={{ marginLeft: 10 }}>{deviceDetail?.deviceName}</h3>}
    >
      <Tabs
        items={[
          {
            key: '1',
            tabKey: '1',
            label: '基本信息',
            children: <BasicInfo data={deviceDetail} loading={devDetailLoading} />,
          },
          { key: '2', tabKey: '2', label: '告警信息', children: <AlarmInfo /> },
          { key: '3', tabKey: '3', label: '设备数据', children: <DeviceData /> },
        ]}
      />
    </DetailLayout>
  )
}
export default DeviceDetail
