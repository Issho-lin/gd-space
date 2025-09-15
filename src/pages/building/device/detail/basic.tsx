/*
 * @Author: linqibin
 * @Date: 2023-12-01 15:37:50
 * @LastEditors: linqibin
 * @LastEditTime: 2025-06-04 09:59:32
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { Device } from '@/api/building'
import { SubTitle, Descriptions, Loading } from '@/components'

interface IProps {
  data?: Device.ResDeviceDetail
  loading?: boolean
}

const BasicInfo: React.FC<IProps> = ({ data, loading }) => {
  return (
    <>
      <SubTitle style={{ fontSize: 15, marginTop: 20, marginBottom: 20 }}>基本信息</SubTitle>
      <Descriptions>
        <Descriptions.Item label="设备名称" span={12}>
          {data?.deviceName}
        </Descriptions.Item>
        <Descriptions.Item label="所属产品" span={12}>
          {data?.productName}
        </Descriptions.Item>
        <Descriptions.Item label="设备类型" span={12}>
          {data?.typeName}
        </Descriptions.Item>
        <Descriptions.Item label="设备ID" span={12}>
          {data?.deviceId}
        </Descriptions.Item>
        <Descriptions.Item label="IOT设备ID" span={12}>
          {data?.deviceCode}
        </Descriptions.Item>
        <Descriptions.Item label="设备位置" span={12}>
          {data?.position}
        </Descriptions.Item>
        <Descriptions.Item label="所属楼栋" span={12}>
          {data?.buildingName}
        </Descriptions.Item>
        <Descriptions.Item label="所属楼层" span={12}>
          {data?.floorName}
        </Descriptions.Item>
        <Descriptions.Item label="经纬度" span={24}>
          {data?.longitude && data?.latitude ? data.longitude + ',' + data?.latitude : ''}
        </Descriptions.Item>
      </Descriptions>
      <Loading show={loading} />
    </>
  )
}
export default BasicInfo
