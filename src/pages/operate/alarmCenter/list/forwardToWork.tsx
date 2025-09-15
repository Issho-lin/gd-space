/*
 * @Author: linqibin
 * @Date: 2024-01-22 15:40:48
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-26 17:34:26
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal, Select } from '@/components'
import { WORK_LEVEL_OPTIONS } from '../../const'
import { useApi } from '@/hooks'
import { useEffect, useState } from 'react'
import type { FormInstance } from 'antd'
import { Input } from 'antd'

interface IProps {
  id?: number
  visible: boolean
  onCancel?: VoidFunction
  form: FormInstance
  confirmLoading?: boolean
  onFinish?: (data: any) => void
  isInvadeAlarm?: boolean
}

const ForwardToWork: React.FC<IProps> = ({
  id,
  visible,
  onCancel,
  form,
  confirmLoading,
  onFinish,
  isInvadeAlarm,
}) => {
  // 告警模板下拉
  const { useWorkOrderTemplateApi } = useApi('Work')
  const { fetchWorkOrderTemplateAll, originWorkOrderTemplateOpt } = useWorkOrderTemplateApi()
  useEffect(() => {
    fetchWorkOrderTemplateAll({ businessType: 1 })
  }, [fetchWorkOrderTemplateAll])

  const { useAlarmToWorkOrder } = useApi('AlarmCenter')

  const { dispatchAlarmToWorkOrderFill } = useAlarmToWorkOrder()

  const [content, setContent] = useState<string>('')

  // 选择 工单模板
  const onSelectedOrderTmp = (val: string, tmp: any) => {
    if (!id) {
      return
    }
    dispatchAlarmToWorkOrderFill.run(
      { id, tempContent: val, code: isInvadeAlarm ? 'intrusionAlarm' : undefined },
      (res: string) => {
        setContent(res)
        form.setFieldsValue({
          _content: tmp.des,
        })
      },
    )
  }

  const onSubmit = (values: any) => {
    onFinish?.({
      ...values,
      content,
    })
  }

  return (
    <Modal
      open={visible}
      title="转工单"
      onCancel={onCancel}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        onFinish={onSubmit}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 14 } }}
      >
        <Form.Item
          name="workLevel"
          label="工单等级"
          rules={[{ required: true, message: '请选择工单等级' }]}
        >
          <Select options={WORK_LEVEL_OPTIONS} />
        </Form.Item>
        <Form.Item
          label="工单模板"
          name="orderTmp"
          rules={[{ required: true, message: '请选择工单模板' }]}
        >
          <Select options={originWorkOrderTemplateOpt} onChange={onSelectedOrderTmp} />
        </Form.Item>
        <Form.Item label="工单内容" name="_content">
          <Input.TextArea rows={4} disabled />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default ForwardToWork
