/*
 * @Author: linqibin
 * @Date: 2023-07-31 16:19:11
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-23 16:40:02
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal } from '@/components'
import { DatePicker, Input, Radio } from 'antd'
import dayjs from 'dayjs'
import { useEffect } from 'react'

interface IP {
  visible: boolean
  onCancel?: () => void
  onOk?: (values: any) => void
  oldDate?: string
  isEdit?: boolean
  confirmLoading?: boolean
}

const ChangeDate: React.FC<IP> = ({ visible, onCancel, onOk, oldDate, isEdit, confirmLoading }) => {
  const [form] = Form.useForm()

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  const onFinish = (values: any) => {
    onOk?.({
      ...values,
      arrivalTime: dayjs(values.arrivalTime).format('YYYY-MM-DD'),
    })
  }

  return (
    <Modal
      title={isEdit ? '编辑' : '批量改期'}
      open={visible}
      forceRender={false}
      onCancel={onCancel}
      onOk={() => form.submit()}
      styles={{ body: { padding: 40 } }}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        onFinish={onFinish}
        layoutMode="vertical"
        layout={{ labelCol: { span: 24 }, wrapperCol: { span: 24 } }}
      >
        {!!isEdit && (
          <Form.Item label="原预计到货时间">
            <DatePicker
              style={{ width: '100%' }}
              value={oldDate ? dayjs(oldDate) : undefined}
              disabled={true}
            />
          </Form.Item>
        )}
        <Form.Item label="预计到货时间" name="arrivalTime" rules={[{ required: true }]}>
          <DatePicker
            style={{ width: '100%' }}
            disabledDate={(cur) => cur && dayjs().subtract(1, 'day').isAfter(cur)}
          />
        </Form.Item>
        {!!isEdit && (
          <Form.Item label="备注" name="remarks">
            <Input.TextArea rows={4} />
          </Form.Item>
        )}
        <Form.Item label="是否通知申请人" name="isNotifyApplicant" initialValue={0}>
          <Radio.Group>
            <Radio value={0}>通知</Radio>
            <Radio value={1}>不通知</Radio>
          </Radio.Group>
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default ChangeDate
