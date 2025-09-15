/*
 * @Author: linqibin
 * @Date: 2023-04-18 14:41:24
 * @LastEditors: linqibin
 * @LastEditTime: 2023-09-20 09:31:49
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Icon, Modal, PreviewImg, Select } from '@/components'
import { useApi } from '@/hooks'
import type { FormInstance } from 'antd'
import { Input, InputNumber } from 'antd'
import { useEffect } from 'react'
import styles from './order.module.less'
import { WORK_LEVEL_OPTIONS } from '../../const'

type RuleValue = {
  ruleTimeHour?: number
  ruleTimeMin?: number
}

export const PushRule: React.FC<{
  value?: RuleValue
  onChange?: (v: RuleValue) => void
}> = ({ value, onChange }) => {
  return (
    <div>
      延迟&nbsp;
      <InputNumber
        min={0}
        value={value?.ruleTimeHour}
        onChange={(v) => onChange?.({ ...value, ruleTimeHour: v as number })}
      />
      &nbsp;小时&nbsp;
      <InputNumber
        min={0}
        max={59}
        value={value?.ruleTimeMin}
        onChange={(v) => onChange?.({ ...value, ruleTimeMin: v as number })}
      />
      &nbsp;分钟推送
    </div>
  )
}

export const Picture: React.FC<{ value?: string }> = ({ value }) => {
  return (
    <div className={styles.picture}>
      {!!value ? (
        <PreviewImg src={value} width={107} height={77} />
      ) : (
        <Icon name="pic" color="#D3E9FB" size={30} />
      )}
    </div>
  )
}

interface IP {
  visible: boolean
  onCancel?: () => void
  form?: FormInstance
  onSubmit?: (value: any) => void
}

const WorkOrder: React.FC<IP> = ({ visible, onCancel, form, onSubmit }) => {
  const { useWorkOrderOptApi } = useApi('Work')
  const { fetchWorkOrderTemplateOpt, workOrderTemplateOpt } = useWorkOrderOptApi()
  // 获取工单模板
  useEffect(() => {
    fetchWorkOrderTemplateOpt({
      businessType: 1,
    })
  }, [fetchWorkOrderTemplateOpt])
  // 选择工单模板
  const onChangeTemplate = (_v: number, opt: any) => {
    const { extra } = opt
    if (!extra) {
      return
    }
    form?.setFieldsValue({
      workOrderContent: extra.tempContent,
      workOrderDescription: extra.tempDescription,
    })
  }
  // 表单提交
  const onFinish = (value: any) => {
    const workOrderTempName = workOrderTemplateOpt.find(
      (item) => item.value === value.workOrderTempId,
    )?.label
    onSubmit?.({
      ...value.rule,
      workOrderTempId: value.workOrderTempId,
      workOrderContent: value.workOrderContent,
      workOrderDescription: value.workOrderDescription,
      workOrderTempName,
      workLevel: value.workLevel,
    })
    onCancel?.()
  }
  // 关闭弹窗，重置表单
  useEffect(() => {
    if (!visible) {
      form?.resetFields()
    }
  }, [form, visible])

  return (
    <Modal
      open={visible}
      width={640}
      title="发送工单"
      onCancel={onCancel}
      onOk={() => form?.submit()}
    >
      <p className={styles.desc}>
        说明：请设置工单模板，场景触发后将根据工单模板内容自动生成工单转发至工单池
      </p>
      <Form
        form={form}
        onFinish={onFinish}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 14 } }}
      >
        <Form.Item
          name="workOrderTempId"
          label="工单模板"
          rules={[{ required: true, message: '请选择工单模板' }]}
        >
          <Select
            options={workOrderTemplateOpt}
            placeholder="请选择工单模板"
            onChange={onChangeTemplate}
          />
        </Form.Item>
        <Form.Item name="workOrderContent" style={{ display: 'none' }}>
          <Input.TextArea rows={4} />
        </Form.Item>
        <Form.Item name="workOrderDescription" label="工单内容">
          <Input.TextArea rows={4} readOnly />
        </Form.Item>
        {/* <Form.Item name="workOrderPic" label="照片">
          <Picture />
        </Form.Item> */}
        <Form.Item name="rule" label="推送规则">
          <PushRule />
        </Form.Item>
        <Form.Item name="workLevel" label="工单等级" rules={[{ required: true }]}>
          <Select placeholder="请选择工单等级" options={WORK_LEVEL_OPTIONS} />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default WorkOrder
