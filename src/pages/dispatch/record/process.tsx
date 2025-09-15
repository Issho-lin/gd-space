/*
 * @Author: linqibin
 * @Date: 2024-07-31 15:56:10
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-07 11:44:44
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { ResPlanRecordFlow, ResPlanRecordPage } from '@/api/dispatch/record'
import { Descriptions, Icon, SubTitle, Svg } from '@components'
import { Divider, Input, Row, Space, Timeline, Descriptions as ADescriptions, Tooltip } from 'antd'
import dayjs from 'dayjs'
import { useMemo } from 'react'
import OrderIcon from './order'
import { useStyleStore } from '@store/style'

// type FieldType = {
//   recordId: number
//   flowCode: string
//   exeRecord: string
// }

interface IProps {
  data?: ResPlanRecordPage
  processData?: ResPlanRecordFlow[]
  onSubmit?: () => void
  exeRecord?: string
  onChangeExeRecord?: (v: string) => void
}

const Process: React.FC<IProps> = ({
  data,
  processData,
  onSubmit,
  exeRecord,
  onChangeExeRecord,
}) => {
  const theme = useStyleStore((state) => state.theme)

  const items = useMemo(() => {
    return processData?.map((item, index) => ({
      key: item.flowId,
      dot: <OrderIcon no={index + 1} />,
      children: (
        <Space direction="vertical" style={{ width: '100%' }}>
          <Row justify="space-between" style={{ paddingLeft: 12 }}>
            <strong>{item.flowName}</strong>
            <span>{dayjs(item.handleTime).format('YYYY-MM-DD HH:mm:ss')}</span>
          </Row>
          {item.isDone === 1 ? (
            <ADescriptions
              labelStyle={{ minWidth: 80 }}
              colon={false}
              items={[
                { key: '1', label: '提交信息', children: item.exeRecord, span: 4 },
                { key: '2', label: '处理人', children: item.handlers, span: 4 },
              ]}
            />
          ) : (
            <Input.TextArea
              value={exeRecord}
              onChange={(e) => onChangeExeRecord?.(e.target.value)}
              rows={4}
              maxLength={200}
              showCount
              onPressEnter={onSubmit}
            />
          )}
        </Space>
      ),
    }))
  }, [exeRecord, onChangeExeRecord, onSubmit, processData])

  return (
    <>
      <Row justify="space-between" style={{ padding: '20px 0' }}>
        <SubTitle>{data?.reserveName}</SubTitle>
        <Tooltip title="3D可视化还没开发完成，先不测">
          <a>
            {theme === 'light' ? (
              <Svg name="A-3D" width="30px" height="30px" />
            ) : (
              <Icon name="A-3D" size={30} />
            )}
          </a>
        </Tooltip>
      </Row>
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
    </>
  )
}
export default Process
