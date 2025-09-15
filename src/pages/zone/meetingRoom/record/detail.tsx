/*
 * @Author: linqibin
 * @Date: 2024-11-06 11:14:26
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-18 18:15:18
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Descriptions, Modal, SubTitle } from '@components'
import {
  APPROVAL_STATUS_BADGE_MAP,
  APPROVE_STATUS,
  APPROVE_STATUS_MAP,
  detailColumns,
} from './const'
import { Input, Form, Space, Tag, Badge, message } from 'antd'
import type { ResMeetingRoomRecordPages } from '@/api/zone/meetingRoom'
import { useEffect, useMemo, useState } from 'react'
import { isJSON } from '@/utils/tool'

interface IProps {
  visible: boolean
  onClose?: VoidFunction
  onCancel: VoidFunction
  isApprove: boolean
  info?: ResMeetingRoomRecordPages
  onPass?: (remarks: string) => void
  onReject?: (remarks: string) => void
  passLoading?: boolean
  rejectLoading?: boolean
  cancelLoading?: boolean
}

const DetailModal: React.FC<IProps> = ({
  visible,
  onClose,
  onCancel,
  isApprove,
  info,
  onPass,
  onReject,
  passLoading,
  rejectLoading,
  cancelLoading,
}) => {
  const columns = useMemo(() => {
    if (isApprove) {
      return [
        ...detailColumns,
        { key: 'meetingRoomTopic', title: '会议主题', span: 24 },
        {
          key: 'participant',
          title: '参会人员',
          span: 24,
          render: (v: string) => {
            if (!isJSON(v)) {
              return '--'
            }
            return (
              <div style={{ width: '100%' }}>
                {JSON.parse(v)?.map((item) => (
                  <Tag key={item.userId} style={{ marginBottom: '10px' }}>
                    {item.userName}
                  </Tag>
                ))}
              </div>
            )
          },
        },
        { key: 'meetingAgenda', title: '会议议题', span: 24 },
      ]
    }
    if (info?.approveStatus === APPROVE_STATUS.CANCELED) {
      return [
        ...detailColumns,
        {
          key: 'approveStatus',
          title: '状态',
          span: 12,
          render: (v: number) => (
            <Badge
              text={APPROVE_STATUS_MAP.get(v)}
              status={APPROVAL_STATUS_BADGE_MAP.get(v) as any}
            />
          ),
        },
      ]
    }
    return detailColumns
  }, [info?.approveStatus, isApprove])

  const approveColumns = useMemo(() => {
    if (
      info?.approveStatus !== APPROVE_STATUS.CANCELED &&
      info?.approveStatus !== APPROVE_STATUS.WAITING
    ) {
      return [
        {
          key: 'approveStatus',
          title: '状态',
          span: 24,
          render: (v: number) => (
            <Badge
              text={APPROVE_STATUS_MAP.get(v)}
              status={APPROVAL_STATUS_BADGE_MAP.get(v) as any}
            />
          ),
        },
        { key: 'remarks', title: '备注' },
      ]
    }
    return []
  }, [info?.approveStatus])

  const [remarks, setRemarks] = useState('')

  const onRefuse = () => {
    if (!remarks) {
      message.info('请填写驳回理由')
      return
    }
    onReject?.(remarks)
  }

  const onApprove = () => {
    onPass?.(remarks)
  }

  useEffect(() => {
    if (!visible) {
      setRemarks('')
    }
  }, [visible])

  return (
    <Modal
      title="预约详情"
      open={visible}
      width={860}
      onCancel={onClose}
      footer={
        isApprove ? (
          <Button.Group>
            <Button onClick={onRefuse} loading={rejectLoading}>
              驳回
            </Button>
            <Button type="primary" onClick={onApprove} loading={passLoading}>
              审核通过
            </Button>
          </Button.Group>
        ) : (
          <Button.Group>
            <Button onClick={onClose}>返回</Button>
            {info?.approveStatus === APPROVE_STATUS.PASSED && (
              <Button type="primary" onClick={onCancel} loading={cancelLoading}>
                取消预约
              </Button>
            )}
          </Button.Group>
        )
      }
      styles={{ body: { padding: 40 } }}
    >
      <Descriptions>
        {columns.map((item) => (
          <Descriptions.Item
            key={item.key}
            span={info?.approveStatus === APPROVE_STATUS.CANCELED ? 12 : item.span}
            label={item.title}
          >
            {info ? (item.render ? item.render(info?.[item.key], info) : info?.[item.key]) : '--'}
          </Descriptions.Item>
        ))}
      </Descriptions>
      {info?.approveStatus !== APPROVE_STATUS.CANCELED && (
        <SubTitle style={{ margin: '20px 0', fontSize: 14 }}>审核结果</SubTitle>
      )}
      {isApprove ? (
        <Form labelCol={{ span: 2 }} wrapperCol={{ span: 24 }}>
          <Form.Item>
            <Input.TextArea
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              rows={6}
              placeholder="请输入备注"
            />
          </Form.Item>
        </Form>
      ) : (
        <Descriptions>
          {approveColumns.map((item) => (
            <Descriptions.Item key={item.key} span={24} label={item.title}>
              {info ? (item.render ? item.render(info?.[item.key]) : info?.[item.key]) : '--'}
            </Descriptions.Item>
          ))}
        </Descriptions>
      )}
    </Modal>
  )
}
export default DetailModal
