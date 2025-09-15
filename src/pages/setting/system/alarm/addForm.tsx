/*
 * @Author: liuyue
 * @Date: 2023-03-22 16:54:02
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-21 09:13:43
 * @Description: 开放平台-产品管理-表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Modal, Form, Select } from '@/components'
import { Input } from 'antd'
import type { FormInstanceType } from '@/components/form/type'
import { ALARM_TYPE_RESPONSE_LEVEL_OPTIONS } from '@/constans/alarm'

export const AddForm: React.FC<{
  visible: boolean
  form: FormInstanceType
  onCancel: () => void
  onFinish: (values: any) => void
  title: string
  // categoryOptions: any
  confirmLoading: boolean
  isEdit?: boolean
}> = ({ visible, onCancel, form, onFinish, title, confirmLoading, isEdit }) => {
  return (
    <Modal
      open={visible}
      title={title}
      width={640}
      onOk={() => {
        form.submit()
      }}
      onCancel={onCancel}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        width="100%"
        onFinish={onFinish}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 14 } }}
      >
        {/* <Form.Item label="所属产品" name="categoryId" rules={[{ required: true }]}>
          <Select options={categoryOptions} placeholder="请选择所属产品" />
        </Form.Item> */}
        <Form.Item label="告警类型" name="alarmType" rules={[{ required: true }]}>
          <Input placeholder="请输入告警类型" maxLength={20} showCount />
        </Form.Item>
        <Form.Item label="告警编号" name="alarmCode" rules={[{ required: true }]}>
          <Input placeholder="请输入告警编号" maxLength={20} showCount disabled={isEdit} />
        </Form.Item>
        <Form.Item label="响应程度" name="responseLevel" rules={[{ required: true }]}>
          <Select placeholder="请选择响应程度" options={ALARM_TYPE_RESPONSE_LEVEL_OPTIONS} />
        </Form.Item>
        <Form.Item label="备注" name="remark" rules={[{ required: false }]}>
          <Input.TextArea rows={4} placeholder="请输入备注" maxLength={100} showCount />
        </Form.Item>
      </Form>
    </Modal>
  )
}
