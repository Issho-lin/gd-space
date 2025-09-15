/*
 * @Author: linqibin
 * @Date: 2023-09-13 11:41:08
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-21 09:33:23
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal, Select } from '@/components'
import type { FormInstance } from 'antd'
import { Input } from 'antd'
import { ALARM_LEVEL_OPTIONS } from './const'
import { useApi } from '@hooks'
import { useEffect } from 'react'

interface IProps {
  visible: boolean
  form: FormInstance
  onCancel?: VoidFunction
  onFinish?: (values: any) => void
  projectOptions?: OptionsType[]
  confirmLoading?: boolean
}

const CreateRule: React.FC<IProps> = ({
  visible,
  form,
  onCancel,
  onFinish,
  projectOptions,
  confirmLoading,
}) => {
  const { useAlarmTypeList } = useApi('AlarmRule')
  const { alarmTypeOpts } = useAlarmTypeList(visible)

  const onSubmit = (data: any) => {
    const alarmType = alarmTypeOpts.find((item) => item.value === data.alarmTypeCode)
    const alarmTypeName = alarmType?.label
    const responseLevel = alarmType?.extra.responseLevel
    onFinish?.({ ...data, alarmTypeName, responseLevel })
  }

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
      title="添加规则"
      width={600}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        layoutMode="vertical"
        layout={{ labelCol: { span: 24 }, wrapperCol: { span: 24 } }}
        onFinish={onSubmit}
      >
        <Form.Item
          label="项目名称"
          name="projectId"
          rules={[{ required: true, message: '请选择项目' }]}
        >
          <Select placeholder="选择项目" options={projectOptions} />
        </Form.Item>
        <Form.Item
          label="规则名称"
          name="configName"
          rules={[
            { required: true },
            {
              pattern: /^[\u4e00-\u9fa5a-zA-Z][\u4e00-\u9fa5a-zA-Z0-9-_]*$/,
              message: '支持中文、英文、数字及特殊字符_-，必须以中文或英文字符开头',
            },
          ]}
        >
          <Input
            maxLength={32}
            autoComplete="off"
            placeholder="1-32位字符，支持中文、英文、数字及特殊字符_-，必须以中文或英文字符开头"
          />
        </Form.Item>
        <Form.Item label="告警类型" name="alarmTypeCode" rules={[{ required: true }]}>
          <Select options={alarmTypeOpts} placeholder="请选择告警类型" />
        </Form.Item>
        <Form.Item
          label="告警级别"
          name="alarmLevel"
          rules={[{ required: true, message: '请选择告警级别' }]}
        >
          <Select placeholder="选择告警级别" options={ALARM_LEVEL_OPTIONS} />
        </Form.Item>
        <Form.Item label="规则描述" name="configDesc">
          <Input.TextArea placeholder="请输入描述信息" rows={4} maxLength={100} showCount />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default CreateRule
