/*
 * @Author: linqibin
 * @Date: 2024-07-25 15:28:27
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-07 11:45:09
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Drawer, Icon, Descriptions, Svg } from '@components'
import { Divider, Row, Space, Timeline, Descriptions as ADescriptions, Tooltip } from 'antd'
import OrderIcon from './order'
import type { ResPlanRecordPage } from '@/api/dispatch/record'
import dayjs from 'dayjs'
import { useApi } from '@hooks'
import { useEffect, useMemo } from 'react'
import { useStyleStore } from '@store/style'

interface IProps {
  visible: boolean
  onClose?: () => void
  data?: ResPlanRecordPage
}

const Detail: React.FC<IProps> = ({ visible, onClose, data }) => {
  const {
    DispatchRecord: { useRecordApi },
  } = useApi('Dispatch')
  const { getPlanRecordDetail, recordDetail } = useRecordApi()

  useEffect(() => {
    if (!data?.recordId) {
      return
    }
    getPlanRecordDetail({ recordId: data.recordId })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data?.recordId])

  const items = useMemo(() => {
    return recordDetail.map((item, index) => ({
      key: item.flowId,
      dot: <OrderIcon no={index + 1} />,
      children: (
        <Space direction="vertical" style={{ width: '100%' }}>
          <Row justify="space-between" style={{ paddingLeft: 12 }}>
            <strong>{item.flowName}</strong>
            <span>{dayjs(item.handleTime).format('YYYY-MM-DD HH:mm:ss')}</span>
          </Row>
          <ADescriptions
            labelStyle={{ minWidth: 80 }}
            colon={false}
            items={[
              { key: '1', label: '提交信息', children: item.exeRecord, span: 4 },
              { key: '2', label: '处理人', children: item.handlers, span: 4 },
            ]}
          />
        </Space>
      ),
    }))
  }, [recordDetail])

  const theme = useStyleStore((state) => state.theme)

  return (
    <Drawer
      title={data?.reserveName}
      open={visible}
      onClose={onClose}
      width={600}
      extra={
        <Tooltip title="3D可视化还没开发完成，先不测">
          <a>
            {theme === 'light' ? (
              <Svg name="A-3D" width="30px" height="30px" />
            ) : (
              <Icon name="A-3D" size={30} />
            )}
          </a>
        </Tooltip>
      }
    >
      <Row style={{ padding: '20px 0' }}>
        <Space>
          <Icon name="alarmCenter" color="#ea272e" size={26} />
          <h3>{data?.recordDesc}</h3>
        </Space>
      </Row>
      <Descriptions labelStyle={{ width: 120 }}>
        {/* <Descriptions.Item label="告警等级" span={24}>
          危险
        </Descriptions.Item> */}
        <Descriptions.Item label="地点" span={24}>
          {data?.devicePosition}
        </Descriptions.Item>
        <Descriptions.Item label="时间" span={24}>
          {dayjs(data?.createTime).format('YYYY-MM-DD HH:mm:ss')}
        </Descriptions.Item>
      </Descriptions>
      <Divider type="horizontal" />
      <Timeline style={{ padding: 12 }} items={items} />
    </Drawer>
  )
}
export default Detail
