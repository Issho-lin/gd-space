/*
 * @Author: linqibin
 * @Date: 2023-04-20 17:55:54
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-07 11:34:35
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Select } from '@/components'
import type { FormInstance } from 'antd'
import type { DataSpecs, Events } from '@/api/operate/scene'
import { useMemo, useState } from 'react'
import SpecsForm from './specs'
import { SpecsConditionOpt, SpecsListConditionOpt, SpecsListMap } from './const'

interface IP {
  data: Events[]
  form: FormInstance
  onFinish?: (value: any) => void
}

const EventsForm: React.FC<IP> = ({ data, form, onFinish }) => {
  //   事件类型选项
  const eventTypeOpt = useMemo(() => {
    return data.map((item) => ({
      value: item.identifier,
      label: item.eventName,
      extra: item,
    }))
  }, [data])
  //   事件类型
  const [eventType, setEventType] = useState('')
  //   选择事件类型
  const onChangeType = (v: string, { extra }: any) => {
    console.log(v, extra)
    if (!extra) {
      return
    }
    setEventType(extra.eventType)
    // 重置
    form.setFieldsValue({
      eventCode: undefined,
      eventCondition: undefined,
      eventConditionValue: undefined,
    })
  }
  // 属性名选项
  const eventNameOpt = useMemo(() => {
    if (!eventType) {
      return []
    }
    return (
      data
        .find((item) => item.eventType === eventType)
        ?.outputData?.map((item) => ({
          value: item.identifier,
          label: item.name,
          extra: item,
        })) ?? []
    )
  }, [data, eventType])
  // 事件数据类型
  const [dataType, setDataType] = useState('')
  // 事件标识符
  const [identifier, setIdentifier] = useState('')
  //   事件dataSpecs
  const [dataSpecs, setDataSpecs] = useState<DataSpecs>()
  // 选择名称
  const onChangeName = (_v: string, { extra }: any) => {
    if (!extra) {
      return
    }
    setDataType(extra.dataType)
    setIdentifier(extra.identifier)
    setDataSpecs(extra.dataSpecs)
    // 重置其他选择器
    form.setFieldsValue({
      eventCondition: undefined,
      eventConditionValue: undefined,
    })
  }
  //   条件选项
  const eventConditionOpt = useMemo(() => {
    if (!dataType || SpecsListMap.has(dataType)) {
      return SpecsConditionOpt
    }
    return SpecsListConditionOpt
  }, [dataType])
  //   值选项
  const eventConditionValueOpt = useMemo(() => {
    if (!identifier) {
      return []
    }
    return (
      eventNameOpt
        .find((item) => item.value === identifier)
        ?.extra.dataSpecsList?.map((item) => ({
          value: item.value,
          label: `${item.name}-${item.value}`,
          extra: item,
        })) ?? []
    )
  }, [eventNameOpt, identifier])

  // 提交
  const onSubmit = (value: any) => {
    const eventTypeName = eventTypeOpt.find((item) => item.value === value.eventType)?.label
    const eventName = eventNameOpt.find((item) => item.value === value.eventCode)?.label
    const eventValueName = eventConditionValueOpt.find(
      (item) => item.value === value.eventConditionValue,
    )?.label
    onFinish?.({
      ...value,
      eventTypeName,
      eventName,
      eventValueName: eventValueName ?? value.eventConditionValue,
    })
  }

  // 表单必填校验
  const validator = (_rules: any, values: any) => {
    if (values === undefined) {
      return Promise.reject(new Error(' '))
    }
    return Promise.resolve()
  }

  return (
    <Form layoutMode="inline" form={form} onFinish={onSubmit}>
      <Form.Item name="eventType" rules={[{ validator }]}>
        <Select
          placeholder="事件类型"
          options={eventTypeOpt}
          style={{ width: 160 }}
          onChange={onChangeType}
        />
      </Form.Item>
      <Form.Item name="eventCode" rules={[{ validator }]}>
        <Select
          placeholder="事件名称"
          options={eventNameOpt}
          style={{ width: 160 }}
          onChange={onChangeName}
        />
      </Form.Item>
      <Form.Item name="eventCondition" rules={[{ validator }]}>
        <Select placeholder="条件" options={eventConditionOpt} style={{ width: 160 }} />
      </Form.Item>
      {SpecsListMap.has(dataType) ? (
        <Form.Item name="eventConditionValue" rules={[{ validator }]}>
          <Select
            placeholder="事件设定值"
            options={eventConditionValueOpt}
            style={{ width: 160 }}
          />
        </Form.Item>
      ) : (
        <SpecsForm name="eventConditionValue" dataSpecs={dataSpecs} />
      )}
    </Form>
  )
}
export default EventsForm
