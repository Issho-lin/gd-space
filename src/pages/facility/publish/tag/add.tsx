/*
 * @Author: linqibin
 * @Date: 2024-06-21 15:46:09
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-25 10:24:35
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Modal } from '@components'
import type { FormInstance } from 'antd'
import { Form, Input } from 'antd'
import { useEffect } from 'react'

interface IProps {
  form: FormInstance
  visible: boolean
  onCancel?: () => void
  onFinish: (data: any) => void
  title: string
  confirmLoading: boolean
}

const AddModal: React.FC<IProps> = ({
  form,
  visible,
  onCancel,
  onFinish,
  title,
  confirmLoading,
}) => {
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
      <Form labelCol={{ span: 5 }} wrapperCol={{ span: 16 }} form={form} onFinish={onFinish}>
        <Form.Item label="标签名称" name="tagName" rules={[{ required: true }]}>
          <Input maxLength={20} showCount placeholder="请输入标签名称" />
        </Form.Item>
        <Form.Item label="备注" name="remark">
          <Input.TextArea rows={4} maxLength={300} showCount />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddModal
