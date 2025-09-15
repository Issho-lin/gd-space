/*
 * @Author: linqibin
 * @Date: 2023-06-30 09:25:48
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-12 11:24:52
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal, UploadPicture } from '@/components'
import { Input } from 'antd'

interface IP {
  visible: boolean
  onCancel?: () => void
  onOk?: (values: any) => void
  confirmLoading?: boolean
  withFileUpload?: boolean
  imagePath?: string
}

const HandleOrder: React.FC<IP> = ({
  visible,
  onCancel,
  onOk,
  confirmLoading,
  withFileUpload,
  imagePath,
}) => {
  const [form] = Form.useForm()

  return (
    <Modal
      title="处理"
      open={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        layoutMode="vertical"
        onFinish={onOk}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 24 } }}
      >
        <Form.Item name="handleDesc" label="处理反馈" rules={[{ required: true }]}>
          <Input.TextArea rows={6} maxLength={500} showCount />
        </Form.Item>
        {withFileUpload && (
          <Form.Item
            name="handleAttachmentList"
            label="上传图片"
            rules={[{ required: true, message: '请上传图片' }]}
          >
            <UploadPicture maxCount={5} imagePath={imagePath} />
          </Form.Item>
        )}
      </Form>
    </Modal>
  )
}
export default HandleOrder
