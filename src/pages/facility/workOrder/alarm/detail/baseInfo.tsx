/*
 * @Author: linqibin
 * @Date: 2023-06-29 10:09:02
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-04 14:49:09
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { ResAlarmOrderDetail } from '@/api/facility/workOrder/alarm'
import { Descriptions, SubTitle } from '@/components'
import { BUSINESS_CODE_ENUM } from '../../common/const'
import { WARNING_SOURCE_MAP } from '../const'

interface IP {
  data?: ResAlarmOrderDetail
}

const BaseInfo: React.FC<IP> = ({
  data: { alarmDetailsInfoVO, initiatorVO, alarmInfo, deviceInfo } = {},
}) => {
  return (
    <>
      <SubTitle style={{ fontSize: 14, marginBottom: 16 }}>工单详情</SubTitle>
      <Descriptions style={{ marginBottom: 40 }}>
        <Descriptions.Item label="工单号" span={12}>
          {alarmDetailsInfoVO?.workCode}
        </Descriptions.Item>
        <Descriptions.Item label="状态" span={12}>
          <span
            style={{
              fontWeight: 550,
              color:
                alarmDetailsInfoVO?.businessCode === BUSINESS_CODE_ENUM.GD_END
                  ? '#52c41a'
                  : '#ffa500',
            }}
          >
            {alarmDetailsInfoVO?.businessName}
          </span>
        </Descriptions.Item>
        <Descriptions.Item label="创建时间" span={12}>
          {alarmDetailsInfoVO?.createTime}
        </Descriptions.Item>
        <Descriptions.Item label="当前处理人" span={12}>
          {alarmDetailsInfoVO?.currentHandler}
        </Descriptions.Item>
      </Descriptions>
      <SubTitle style={{ fontSize: 14, marginBottom: 16 }}>提单人信息</SubTitle>
      <Descriptions style={{ marginBottom: 40 }}>
        <Descriptions.Item label="姓名" span={12}>
          {initiatorVO?.initiatorName}
        </Descriptions.Item>
        <Descriptions.Item label="联系电话" span={12}>
          {initiatorVO?.initiatorMobile}
        </Descriptions.Item>
      </Descriptions>
      <SubTitle style={{ fontSize: 14, marginBottom: 16 }}>告警信息</SubTitle>
      <Descriptions style={{ marginBottom: 40 }}>
        <Descriptions.Item label="告警来源" span={12}>
          {alarmInfo?.warningSource ? WARNING_SOURCE_MAP.get(+alarmInfo.warningSource) : ''}
        </Descriptions.Item>
        <Descriptions.Item label="告警等级" span={12}>
          {alarmInfo?.alarmLevel}
        </Descriptions.Item>
        <Descriptions.Item label="告警类型" span={12}>
          {alarmInfo?.alarmTypeName}
        </Descriptions.Item>
        <Descriptions.Item label="上报值" span={12}>
          {alarmInfo?.reportedValue}
        </Descriptions.Item>
        <Descriptions.Item label="告警时间" span={12}>
          {alarmInfo?.alarmTime}
        </Descriptions.Item>
        <Descriptions.Item label="工单描述" span={12}>
          {alarmInfo?.content}
        </Descriptions.Item>
        <Descriptions.Item label="附件" span={24}>
          <a href={alarmInfo?.filePath} target="_blank" download rel="noreferrer">
            {alarmInfo?.filePath}
          </a>
        </Descriptions.Item>
      </Descriptions>
      <SubTitle style={{ fontSize: 14, marginBottom: 16 }}>关联设备</SubTitle>
      <Descriptions>
        <Descriptions.Item label="设备系统" span={12}>
          {deviceInfo?.categoryName}
        </Descriptions.Item>
        <Descriptions.Item label="产品品类" span={12}>
          {deviceInfo?.subCategoryName}
        </Descriptions.Item>
        <Descriptions.Item label="设备名称" span={12}>
          {deviceInfo?.deviceName}
        </Descriptions.Item>
        <Descriptions.Item label="设备编号" span={12}>
          {deviceInfo?.deviceCode}
        </Descriptions.Item>
        <Descriptions.Item label="设备位置" span={24}>
          {deviceInfo?.deviceLocation}
        </Descriptions.Item>
      </Descriptions>
    </>
  )
}
export default BaseInfo
