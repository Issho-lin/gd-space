/*
 * @Author: linqibin
 * @Date: 2023-07-05 14:29:46
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-05 11:23:55
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { ResWorkCodingRule } from '@/api/facility/workOrder/code'
import { Descriptions, Drawer, SubTitle } from '@/components'
import { Card } from 'antd'
import dayjs from 'dayjs'

interface IP {
  visible: boolean
  onClose?: () => void
  data?: ResWorkCodingRule
}

const CodeRuleDetail: React.FC<IP> = ({ visible, onClose, data }) => {
  return (
    <Drawer visible={visible} onClose={onClose} title="编码详情" width={600}>
      <Descriptions style={{ marginTop: 20 }}>
        <Descriptions.Item label="适用项目" span={24}>
          {data?.projectName}
        </Descriptions.Item>
        <Descriptions.Item label="工单类型" span={24}>
          {data?.workTypeName}
        </Descriptions.Item>
        <Descriptions.Item label="编号说明" span={24}>
          {data?.remark}
        </Descriptions.Item>
        <Descriptions.Item label="更新时间" span={24}>
          {data?.updateTime ? dayjs(data.updateTime).format('YYYY-MM-DD HH:mm:ss') : ''}
        </Descriptions.Item>
      </Descriptions>
      <SubTitle style={{ marginTop: 40, marginBottom: 20, fontSize: 15 }}>规则</SubTitle>
      <Card
        bordered={false}
        bodyStyle={{
          textAlign: 'center',
          fontSize: 16,
          fontWeight: 550,
        }}
      >
        {data?.preview}
      </Card>
    </Drawer>
  )
}
export default CodeRuleDetail
