/*
 * @Author: linqibin
 * @Date: 2023-04-07 14:37:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-06 11:45:36
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Input, Radio, Switch } from 'antd'
import { useEffect } from 'react'
import { PROVIDER_TYPE_OPTIONS } from './const'

interface IP {
  visible: boolean
  form: FormInstanceType
  onCancel?: () => void
  onFinish?: (values: any) => void
  id?: number
  confirmLoading?: boolean
}

const AddForm: React.FC<IP> = ({ visible, form, onCancel, onFinish, id, confirmLoading }) => {
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  return (
    <Modal
      title={id ? '编辑服务商' : '添加服务商'}
      open={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        onFinish={onFinish}
        layout={{ labelCol: { span: 7 }, wrapperCol: { span: 14 } }}
      >
        <Form.Item name="type" label="类型" rules={[{ required: true, message: '请选择类型' }]}>
          <Radio.Group>
            {PROVIDER_TYPE_OPTIONS.map((item) => (
              <Radio value={item.value} key={item.value}>
                {item.label}
              </Radio>
            ))}
          </Radio.Group>
        </Form.Item>
        <Form.Item name="name" label="账号名称" rules={[{ required: true }]}>
          <Input placeholder="请输入账号名称" />
        </Form.Item>
        <Form.Item name="remark" label="描述">
          <Input placeholder="请输入描述" />
        </Form.Item>
        <Form.Item name="appKey" label="app_key" rules={[{ required: true }]}>
          <Input placeholder="请输入app_key" />
        </Form.Item>
        <Form.Item name="appSecret" label="app_secret" rules={[{ required: true }]}>
          <Input placeholder="请输入app_secret" />
        </Form.Item>
        <Form.Item name="status" label="是否启用" valuePropName="checked">
          <Switch />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddForm
