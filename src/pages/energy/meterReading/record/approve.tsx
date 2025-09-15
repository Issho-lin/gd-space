/*
 * @Author: linqibin
 * @Date: 2024-08-14 10:53:06
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-26 18:01:20
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Modal, Select } from '@components'
import { Form, type FormInstance, Input } from 'antd'
import { APPROVE_RST_OPTIONS } from './const'
import { useEffect } from 'react'

interface IProps {
  visible: boolean
  onClose: () => void
  form: FormInstance
  onFinish: (data: any) => void
  confirmLoading?: boolean
}

const ApproveModal: React.FC<IProps> = ({ visible, onClose, form, onFinish, confirmLoading }) => {
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  return (
    <Modal
      title="审核"
      open={visible}
      onCancel={onClose}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form form={form} onFinish={onFinish} labelCol={{ span: 6 }} wrapperCol={{ span: 14 }}>
        <Form.Item label="审批结果" name="approveResult">
          <Select options={APPROVE_RST_OPTIONS} />
        </Form.Item>
        <Form.Item label="备注" name="remark">
          <Input.TextArea rows={4} />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default ApproveModal
