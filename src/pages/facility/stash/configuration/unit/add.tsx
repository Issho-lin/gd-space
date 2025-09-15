/*
 * @Author: liuyue
 * @Date: 2023-06-27 11:09:33
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-12 09:18:39
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Form, Modal } from '@/components'
import { Input, Radio } from 'antd'

type PropsType = {
  visible: boolean
  form: any
  onClose: () => void
  onFinish: (v: any) => void
  editId?: any
  confirmLoading?: boolean
}

const AddForm: React.FC<PropsType> = ({ visible, form, onClose, onFinish, confirmLoading }) => {
  return (
    <Modal
      open={visible}
      title={'新增'}
      width={600}
      onCancel={onClose}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        onFinish={onFinish}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 16 } }}
      >
        <Form.Item name="unitName" label="计量单位名称" rules={[{ required: true }]}>
          <Input placeholder="请输入计量单位名称" maxLength={10} />
        </Form.Item>
        <Form.Item name="allowDecimal" label="允许小数" rules={[{ required: false }]}>
          <Radio.Group>
            <Radio value={0}>允许</Radio>
            <Radio value={1}>禁止</Radio>
          </Radio.Group>
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddForm
