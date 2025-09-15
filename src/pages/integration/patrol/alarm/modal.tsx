/*
 * @Author: linqibin
 * @Date: 2023-01-11 17:30:39
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-01 10:08:05
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { useApi } from '@/hooks'
import { Button, Col, Divider, Input, Row } from 'antd'
import React, { useEffect, useMemo } from 'react'
import Pictures from '../../invade/pictures'
import { HandleStatus } from '../../invade/status'
import Uploader from '../../invade/upload'
import Text from '../../common/text'

interface IP {
  form: FormInstanceType
  visible: boolean
  onCancel?: () => void
  type: string
  onFinish?: (values: any) => void
  imagePath: string
}

const ModalForm: React.FC<IP> = ({ form, visible, onCancel, type, onFinish, imagePath }) => {
  const config = useMemo(() => {
    return type === 'detail'
      ? { footer: <Button onClick={onCancel}>关闭</Button> }
      : { onOk: () => form.submit() }
  }, [form, onCancel, type])

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  const { useFetchConstantsApi } = useApi('Common')
  const { fetchConstants, constants } = useFetchConstantsApi()

  useEffect(() => {
    fetchConstants({
      constantsType: 'intrusion_alarm.event_level_id',
    })
  }, [fetchConstants])

  const eventLevelOptions = useMemo(() => {
    return constants.map((item) => ({
      label: item.name,
      value: +item.code,
    }))
  }, [constants])

  const validator = (_rule: any, values: string[]) => {
    if (!values?.length) {
      return Promise.reject(new Error('请上传处理图片'))
    }
    return Promise.resolve()
  }

  const handleFinish = (values: any) => {
    const id = form.getFieldValue('id')
    onFinish?.({
      id,
      dealContent: values.dealContent,
      eventLevel: values.eventLevel,
      processPicUrls: values.processPicUrls.map((item: string) => ({
        url: item,
      })),
    })
  }

  return (
    <Modal
      title={type === 'detail' ? '详情' : '处理'}
      width={760}
      open={visible}
      onCancel={onCancel}
      {...config}
    >
      <Form
        form={form}
        layout={{ labelCol: { span: 8 }, wrapperCol: { span: 16 } }}
        style={{ padding: '0 10px' }}
        onFinish={handleFinish}
      >
        <Row>
          <Col span={12}>
            <Form.Item label="项目名称" name="projectName">
              <Text />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="报警类型" name="alarmTypeName">
              <Text />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="告警时间" name="alarmTime">
              <Text />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="报警地点" name="alarmAddress">
              <Text />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="报警内容" name="alarmData">
              <Text />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="巡检ID" name="keepWatchRecordId">
              <Text />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="通知手机" name="noticeTel">
              <Text />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="处理状态" name="status">
              <HandleStatus />
            </Form.Item>
          </Col>
          {type === 'detail' && (
            <>
              <Col span={12}>
                <Form.Item label="处理人员" name="dealName">
                  <Text />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="处理时间" name="dealTime">
                  <Text />
                </Form.Item>
              </Col>
            </>
          )}
        </Row>
        <Divider style={{ marginTop: 0 }} />
        {type === 'detail' ? (
          <>
            <Row>
              <Col span={12}>
                <Form.Item label="处理反馈" name="dealContent">
                  <Text />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="事件级别">
                  {
                    eventLevelOptions.find(
                      (item) => item.value === +form.getFieldValue('eventLevel'),
                    )?.label
                  }
                </Form.Item>
              </Col>
            </Row>
            <Row>
              <Col span={24}>
                <Form.Item
                  label="处理图片"
                  name="processPicUrls"
                  labelCol={{ span: 4 }}
                  wrapperCol={{ span: 20 }}
                >
                  <Pictures />
                </Form.Item>
              </Col>
            </Row>
          </>
        ) : (
          <>
            <Row>
              <Col span={24}>
                <Form.Item
                  label="处理反馈"
                  name="dealContent"
                  labelCol={{ span: 4 }}
                  wrapperCol={{ span: 20 }}
                  rules={[{ required: true }]}
                >
                  <Input.TextArea
                    style={{ width: 545 }}
                    rows={4}
                    placeholder="请输入反馈意见"
                    maxLength={300}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row>
              <Col span={24}>
                <Form.Item
                  label="事件级别"
                  name="eventLevel"
                  labelCol={{ span: 4 }}
                  wrapperCol={{ span: 20 }}
                >
                  <Select
                    style={{ width: 194 }}
                    options={eventLevelOptions}
                    placeholder="请选择事件级别"
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row>
              <Col span={24}>
                <Form.Item
                  label="处理图片"
                  name="processPicUrls"
                  labelCol={{ span: 4 }}
                  wrapperCol={{ span: 20 }}
                  required
                  rules={[{ validator }]}
                >
                  <Uploader imagePath={imagePath} />
                </Form.Item>
              </Col>
            </Row>
          </>
        )}
      </Form>
    </Modal>
  )
}
export default ModalForm
