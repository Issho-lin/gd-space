/*
 * @Author: liuyue
 * @Date: 2024-11-04 14:49:56
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-13 18:39:05
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Form, Descriptions, SubTitle, ButtonSeries, Button, Drawer } from '@components'
import { Badge, Input, Row, Select } from 'antd'
import {
  ApproveOptions,
  resultColumns,
  detailColumns,
  APPROVE_STATUS,
  APPROVE_STATUS_BADGE_MAP,
  APPROVE_STATUS_MAP,
} from './const'
import { useEffect } from 'react'
import { useApi } from '@hooks'
import dayjs from 'dayjs'

const ExamineModel: React.FC<{
  onFinish: (values: any) => void
  form?: any
  onCancel: () => void
  visible: boolean
  id?: number
  confirmLoading?: boolean
  isApprove: string
}> = ({ onFinish, form, onCancel, visible, confirmLoading, id, isApprove }) => {
  const {
    ZoneActivity: { useEnrollApi },
  } = useApi('Zone')
  const { getActivityEnrollDetail, enrollDetail } = useEnrollApi()

  useEffect(() => {
    if (id && visible) {
      getActivityEnrollDetail({ enrollId: id })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, visible])

  const approveStatus = Form.useWatch('approveStatus', form)

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  return (
    <Drawer
      open={visible}
      onClose={onCancel}
      title="报名详情"
      width={800}
      footer={
        enrollDetail?.approveStatus === `${APPROVE_STATUS.pending}` && isApprove === 'Y' ? (
          <Row justify="center">
            <ButtonSeries>
              <Button size="large" style={{ width: 130 }} onClick={onCancel}>
                取消
              </Button>
              <Button
                size="large"
                style={{ width: 130, marginLeft: 12 }}
                type="primary"
                onClick={() => form.submit()}
                loading={confirmLoading}
              >
                确定
              </Button>
            </ButtonSeries>
          </Row>
        ) : null
      }
    >
      <SubTitle style={{ margin: '20px 0', fontSize: 14 }}>报名信息</SubTitle>
      <Descriptions>
        {detailColumns.map((item) => (
          <Descriptions.Item key={item.key} span={24} label={item.title}>
            {enrollDetail
              ? item.render
                ? item.render(enrollDetail[item.key], enrollDetail)
                : enrollDetail[item.key] ?? '--'
              : '--'}
          </Descriptions.Item>
        ))}
        {(enrollDetail?.approveStatus === `${APPROVE_STATUS.pending}` ||
          enrollDetail?.approveStatus === `${APPROVE_STATUS.cancelled}`) && (
          <Descriptions.Item label="状态" span={24}>
            <Badge
              status={APPROVE_STATUS_BADGE_MAP.get(+enrollDetail.approveStatus) as any}
              text={APPROVE_STATUS_MAP.get(+enrollDetail.approveStatus)}
            />
          </Descriptions.Item>
        )}
        {enrollDetail?.approveStatus === `${APPROVE_STATUS.cancelled}` && (
          <Descriptions.Item label="取消时间" span={24}>
            {enrollDetail.updateTime
              ? dayjs(enrollDetail.updateTime).format('YYYY-MM-DD HH:mm:ss')
              : '--'}
          </Descriptions.Item>
        )}
      </Descriptions>
      {enrollDetail?.approveStatus === `${APPROVE_STATUS.pending}` && isApprove === 'Y' && (
        <>
          <SubTitle style={{ margin: '20px 0', fontSize: 14 }}>审核</SubTitle>
          <Form
            form={form}
            onFinish={onFinish}
            layout={{ wrapperCol: { span: 16 }, labelCol: { span: 6 } }}
            style={{ marginTop: '30px' }}
          >
            <Form.Item
              label="审核状态"
              name="approveStatus"
              rules={[{ required: true, message: '请选择审核状态' }]}
            >
              <Select options={ApproveOptions} placeholder="请选择审核状态" />
            </Form.Item>
            <Form.Item
              label="备注"
              name="remark"
              rules={[
                {
                  required: approveStatus === APPROVE_STATUS.rejected,
                  message: '请填写驳回的原因',
                },
              ]}
            >
              <Input.TextArea rows={4} placeholder="请填写审核说明" maxLength={250} showCount />
            </Form.Item>
          </Form>
        </>
      )}

      {(enrollDetail?.approveStatus === `${APPROVE_STATUS.passed}` ||
        enrollDetail?.approveStatus === `${APPROVE_STATUS.rejected}`) && (
        <>
          <SubTitle style={{ margin: '20px 0', fontSize: 14 }}>审核结果</SubTitle>
          <Descriptions>
            {resultColumns.map((item) => (
              <Descriptions.Item key={item.key} span={item.span} label={item.title}>
                {enrollDetail
                  ? item.render
                    ? item.render(enrollDetail[item.key])
                    : enrollDetail[item.key] ?? '--'
                  : '--'}
              </Descriptions.Item>
            ))}
          </Descriptions>
        </>
      )}
    </Drawer>
  )
}

export default ExamineModel
