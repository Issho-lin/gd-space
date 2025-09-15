/*
 * @Author: linqibin
 * @Date: 2024-10-11 09:23:39
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-11 14:47:24
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Modal, Pictures, Select, Text } from '@components'
import type { FormInstance } from 'antd'
import { Checkbox, Col, Divider, Form, Input, Row } from 'antd'
import { APPROVAL_OPTIONS, approveFormData } from './const'
import { useApi } from '@hooks'
import { useEffect, useMemo } from 'react'

interface IProps {
  visible: boolean
  onCancel?: VoidFunction
  form: FormInstance
  userId?: string
  projectId?: number
  confirmLoading?: boolean
  onFinish?: (values: any) => void
}

const ApproveModal: React.FC<IProps> = ({
  visible,
  onCancel,
  form,
  userId,
  projectId,
  confirmLoading,
  onFinish,
}) => {
  const { useAccessBuildDeviceNewApi } = useApi('AccessDevice')
  const { fetchBuildDevice, buildDevice } = useAccessBuildDeviceNewApi()

  useEffect(() => {
    if (projectId && userId) {
      fetchBuildDevice({
        userId,
        projectId,
      })
    }
  }, [fetchBuildDevice, projectId, userId])

  const approveRst = Form.useWatch('approveRst', form)

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  const deviceList = useMemo(
    () => buildDevice.filter((item) => item.accessType === 1),
    [buildDevice],
  )

  return (
    <Modal
      open={visible}
      width={680}
      onCancel={onCancel}
      title="访客预约审核"
      confirmLoading={confirmLoading}
      onOk={() => form.submit()}
    >
      <Form
        form={form}
        labelAlign="right"
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 15 }}
        onFinish={onFinish}
      >
        <Row>
          {approveFormData.map((item) => (
            <Col span={12} key={item.key}>
              <Form.Item label={item.label} name={item.key} style={{ marginBottom: 10 }}>
                {item.key === 'faceUrl' ? <Pictures /> : <Text />}
              </Form.Item>
            </Col>
          ))}
        </Row>
        <Divider />
        <Row>
          <Col span={24}>
            <Form.Item
              label="审核结果"
              name="approveRst"
              labelCol={{ span: 4 }}
              wrapperCol={{ span: 18 }}
              rules={[{ required: true, message: '请选择审核结果' }]}
            >
              <Select options={APPROVAL_OPTIONS} />
            </Form.Item>
          </Col>
          {approveRst === 1 && (
            <Col span={24}>
              <Form.Item
                label="授权空间"
                name="buildIds"
                labelCol={{ span: 4 }}
                wrapperCol={{ span: 18 }}
                rules={[{ required: true, message: '请选择授权空间' }]}
              >
                <Checkbox.Group>
                  {deviceList.map((item) => (
                    <Checkbox key={item.buildId} value={item.buildId}>
                      {item.buildName}
                    </Checkbox>
                  ))}
                </Checkbox.Group>
              </Form.Item>
            </Col>
          )}
          <Col span={24}>
            <Form.Item
              label="备注"
              name="remark"
              labelCol={{ span: 4 }}
              wrapperCol={{ span: 18 }}
              rules={[{ required: approveRst === 0, message: '请填写备注' }]}
            >
              <Input.TextArea rows={4} />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  )
}
export default ApproveModal
