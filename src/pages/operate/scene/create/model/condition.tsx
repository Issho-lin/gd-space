/*
 * @Author: linqibin
 * @Date: 2023-04-19 09:38:00
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-10 09:17:51
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal, Select } from '@/components'
import { useApi } from '@/hooks'
import type { FormInstance } from 'antd'
import { useEffect, useMemo, useState } from 'react'
import PropertiesForm from './properties'
import EventsForm from './events'
import ServicesForm from './services'
import { DEVICE_STATUS_OPTIONS } from './const'

interface IP {
  visible: boolean
  onCancel?: () => void
  productCode?: string
  /** 触发条件和限制条件是属性和事件，执行动作是属性和服务 */
  type: 'trigger' | 'limit' | 'execute'
  form: FormInstance
  onSubmit?: (key: string, value: any) => void
}

const Condition: React.FC<IP> = ({
  visible,
  onCancel,
  productCode,
  type: action,
  form,
  onSubmit,
}) => {
  const { useThingModelApi } = useApi('Scene')
  const { fetchThingModel, properties, events, services } = useThingModelApi()
  // 查询物模型数据
  useEffect(() => {
    if (!productCode) {
      return
    }
    fetchThingModel({ productCode })
  }, [fetchThingModel, productCode])
  // 触发类型
  const [type, setType] = useState<string>()
  // 选择触发类型
  const onChangeType = (v: typeof type) => {
    setType(v)
    // 重置其他选择器
    form.resetFields()
  }
  // 触发类型选项
  const typeOpt = useMemo(() => {
    if (action === 'execute') {
      if (properties.length && services.length) {
        return [
          { value: 'attributeList', label: '属性触发' },
          { value: 'serviceList', label: '服务触发' },
        ]
      }
      if (properties.length) {
        return [{ value: 'attributeList', label: '属性触发' }]
      }
      if (services.length) {
        return [{ value: 'serviceList', label: '服务触发' }]
      }
      return []
    }
    if (action === 'limit') {
      if (properties.length) {
        return [{ value: 'attributeList', label: '属性触发' }]
      }
      return []
    }
    // console.log(properties, events)
    if (properties.length && events.length) {
      return [
        { value: 'attributeList', label: '属性触发' },
        { value: 'eventsList', label: '事件触发' },
        { value: 'statusTrigger', label: '状态触发' },
      ]
    }
    if (properties.length) {
      return [
        { value: 'attributeList', label: '属性触发' },
        { value: 'statusTrigger', label: '状态触发' },
      ]
    }
    if (events.length) {
      return [
        { value: 'eventsList', label: '事件触发' },
        { value: 'statusTrigger', label: '状态触发' },
      ]
    }
    return [{ value: 'statusTrigger', label: '状态触发' }]
  }, [action, events, properties, services])

  useEffect(() => {
    if (!visible) {
      form.resetFields()
      // setType('attributeList')
    }
  }, [form, visible])

  const onFinish = (value: any) => {
    if (!type) return
    onSubmit?.(type, value)
  }

  useEffect(() => {
    if (typeOpt.length) {
      setType(typeOpt[0].value)
    }
  }, [typeOpt])

  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
      title="配置条件"
      width="fit-content"
    >
      <div style={{ display: type === 'serviceList' ? 'block' : 'flex' }}>
        <div style={{ marginRight: type === 'serviceList' ? 0 : 8, marginBottom: 16 }}>
          <Select
            placeholder="触发方式"
            options={typeOpt}
            style={{ width: type === 'serviceList' ? 320 : 160 }}
            value={type}
            onChange={onChangeType}
          />
        </div>
        {type === 'attributeList' ? (
          <PropertiesForm form={form} data={properties} onFinish={onFinish} action={action} />
        ) : type === 'eventsList' ? (
          <EventsForm form={form} data={events} onFinish={onFinish} />
        ) : type === 'serviceList' ? (
          <ServicesForm form={form} data={services} onFinish={onFinish} />
        ) : (
          <Form form={form} layoutMode="inline" onFinish={onFinish}>
            <Form.Item name="statusTrigger">
              <Select
                placeholder="设备状态"
                options={DEVICE_STATUS_OPTIONS}
                style={{ width: 160 }}
              />
            </Form.Item>
          </Form>
        )}
      </div>
    </Modal>
  )
}
export default Condition
