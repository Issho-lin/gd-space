/*
 * @Author: linqibin
 * @Date: 2024-07-25 14:20:42
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-06 14:40:55
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Modal, Select } from '@components'
import { Form, Input, type FormInstance } from 'antd'
import { LIB_TYPE_OPTIONS } from './const'
import { useEffect } from 'react'

export type FieldType = {
  libName: string
  libType: number
  libDesc: string
}

interface IProps {
  visible: boolean
  onCancel?: VoidFunction
  confirmLoading?: boolean
  form: FormInstance
  onFinish?: (value: FieldType) => void
  title: string
}

const CreateModal: React.FC<IProps> = ({
  visible,
  onCancel,
  confirmLoading,
  form,
  onFinish,
  title,
}) => {
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      confirmLoading={confirmLoading}
      onOk={() => form.submit()}
      title={title}
    >
      <Form form={form} onFinish={onFinish} labelCol={{ span: 6 }} wrapperCol={{ span: 14 }}>
        <Form.Item label="预案库名称" name="libName" rules={[{ required: true }]}>
          <Input placeholder="请输入预案库名称" maxLength={20} showCount />
        </Form.Item>
        <Form.Item
          label="预案类型"
          name="libType"
          rules={[{ required: true, message: '请选择预案类型' }]}
        >
          <Select options={LIB_TYPE_OPTIONS} placeholder="请选择预案类型" />
        </Form.Item>
        <Form.Item label="预案库描述" name="libDesc" rules={[{ required: true }]}>
          <Input.TextArea rows={4} maxLength={500} showCount />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default CreateModal
