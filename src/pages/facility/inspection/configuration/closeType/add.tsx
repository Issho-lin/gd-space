/*
 * @Author: pengli
 * @Date: 2023-07-18 16:11:17
 * @LastEditors: pengli
 * @LastEditTime: 2023-07-18 16:11:17
 * @Description: 巡检基础配置
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Form, Modal } from '@/components'
import { Regs } from '@/utils/check'
import { Input } from 'antd'

type PropsType = {
  visible: boolean
  form: any
  onClose: () => void
  onFinish: (v: any) => void
  editId?: any
  confirmLoading?: boolean
}

const AddForm: React.FC<PropsType> = ({ visible, form, onClose, onFinish, editId, confirmLoading }) => {
  return (
    <Modal
      open={visible}
      title={editId ? '编辑关闭类型' : '新增关闭类型'}
      width={600}
      onCancel={onClose}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        width={480}
        onFinish={onFinish}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 16 } }}
      >
        <Form.Item
          name="typeName"
          label="关闭类型"
          rules={[
            { required: true, message: '请输入关闭类型' },
            { pattern: Regs.cnEnNum, message: '仅支持中英文及数字' },
            { max: 30, message: '最长30个字符' },
          ]}
        >
          <Input placeholder="请输入关闭类型" maxLength={30} />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddForm
