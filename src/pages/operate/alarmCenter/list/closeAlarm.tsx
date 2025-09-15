/*
 * @Author: liuyue
 * @Date: 2023-04-11 14:47:59
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-05 14:35:47
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { useApi } from '@/hooks'
import { useUserStore } from '@store/user'
import { Input } from 'antd'
import { useEffect, useState } from 'react'
// import { useModel } from 'umi'

interface IP {
  visible: boolean
  form: FormInstanceType
  onCancel?: () => void
  onFinish?: (values: any) => void
  confirmLoading: boolean
}

const CloseAlarm: React.FC<IP> = ({ visible, form, onCancel, onFinish, confirmLoading }) => {
  const { getUserInfo, userInfo } = useUserStore()
  const { useFetchConstantsApi } = useApi('Common')
  const { constants, fetchConstants } = useFetchConstantsApi()

  useEffect(() => {
    fetchConstants({ constantsType: 'platform.fire_alarm_reasons' })
  }, [fetchConstants])

  useEffect(() => {
    getUserInfo()
  }, [getUserInfo])

  const [alarmReasonType, setAlarmReasonType] = useState('')

  useEffect(() => {
    if (!visible) {
      setAlarmReasonType('1')
      form.resetFields()
    } else {
      form.setFieldsValue({
        name: userInfo?.realName,
        alarmReasonType: constants ? constants[0]?.code : undefined,
      })
    }
  }, [constants, form, userInfo, visible])

  useEffect(() => {
    console.log(form.getFieldValue('alarmReasonType'), '--')
  }, [form])

  return (
    <Modal title="消警" open={visible} confirmLoading={confirmLoading} onCancel={onCancel} onOk={() => form.submit()}>
      <Form
        form={form}
        onFinish={onFinish}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 16 } }}
      >
        <Form.Item label="操作人" name="name" rules={[{ required: false }]}>
          <Input placeholder="请输入操作人" maxLength={50} disabled />
        </Form.Item>

        <Form.Item label="消警原因" name="reason" required>
          <Form.Item
            label=""
            name="alarmReasonType"
            rules={[{ required: true, message: '请选择消警原因' }]}
          >
            <Select
              options={constants?.map((item) => ({
                value: item.code,
                label: item.name,
              }))}
              placeholder="请选择消警原因"
              onChange={(value) => {
                setAlarmReasonType(value)
              }}
            />
          </Form.Item>
          {alarmReasonType === '4' && (
            <Form.Item
              name="alarmReason"
              label=""
              rules={[{ required: true, message: '请输入消警原因' }]}
            >
              <Input placeholder="消警原因" maxLength={50} />
            </Form.Item>
          )}
        </Form.Item>

        <Form.Item label="消警说明" name="illustrate" rules={[{ required: false }]}>
          <Input.TextArea rows={6} placeholder="消警说明" maxLength={300} />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default CloseAlarm
