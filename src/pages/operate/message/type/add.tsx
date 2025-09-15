/*
 * @Author: linqibin
 * @Date: 2023-04-04 16:20:06
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-22 09:14:11
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal } from '@/components'
import FormatInput from '@/components/form/formatInput'
import type { FormInstanceType } from '@/components/form/type'
import { Input, Switch } from 'antd'
import { useEffect } from 'react'

interface IP {
  title: string
  visible: boolean
  form: FormInstanceType
  onCancel?: () => void
  onFinish?: (values: any) => void
  confirmLoading?: boolean
}

const AddForm: React.FC<IP> = ({ visible, form, onCancel, onFinish, title, confirmLoading }) => {
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  return (
    <Modal
      title={title}
      open={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        onFinish={onFinish}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 16 } }}
      >
        <Form.Item label="消息类型名称" name="typeName" rules={[{ required: true }]}>
          <FormatInput
            placeholder="请输入消息类型名称"
            maxLength={50}
            form={form as any}
            name="typeName"
          />
        </Form.Item>
        <Form.Item label="消息说明" name="typeDesc">
          <Input.TextArea rows={4} placeholder="请输入消息说明" />
        </Form.Item>
        <Form.Item label="是否启用" valuePropName="checked" name="enableFlag">
          <Switch />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddForm
