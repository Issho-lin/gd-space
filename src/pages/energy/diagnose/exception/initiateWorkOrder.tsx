/*
 * @Author: linqibin
 * @Date: 2024-07-17 17:58:34
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-18 14:59:27
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal, Select, UploadPicture } from '@components'
import { type FormInstance, Input } from 'antd'
import { WORK_ORDER_LEVEL_OPTIONS } from './const'
import { useEffect } from 'react'

interface IProps {
  visible: boolean
  onCancel?: () => void
  form: FormInstance
  onFinish?: (v: any) => void
  confirmLoading?: boolean
  imagePath?: string
}

const InitiateWorkOrder: React.FC<IProps> = ({
  visible,
  onCancel,
  form,
  onFinish,
  confirmLoading,
  imagePath,
}) => {
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  return (
    <Modal
      title="发起工单"
      open={visible}
      onCancel={onCancel}
      width={660}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        layout={{ labelCol: { span: 5 }, wrapperCol: { span: 16 } }}
        onFinish={onFinish}
      >
        <Form.Item
          label="工单等级"
          name="workLevel"
          rules={[{ required: true, message: '请选择工单等级' }]}
        >
          <Select options={WORK_ORDER_LEVEL_OPTIONS} />
        </Form.Item>
        <Form.Item
          label="工单描述"
          name="content"
          rules={[{ required: true, message: '请填写工单描述' }]}
        >
          <Input.TextArea rows={4} maxLength={1000} showCount />
        </Form.Item>
        <Form.Item label="图片上传" name="attachmentList">
          <UploadPicture maxCount={5} imagePath={imagePath} />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default InitiateWorkOrder
