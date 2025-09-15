/*
 * @Author: linqibin
 * @Date: 2023-04-21 10:34:13
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-29 10:47:54
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form } from '@/components'
import { DatePicker, Input, InputNumber } from 'antd'
import type { DataSpecs } from '@/api/operate/scene'
import dayjs from 'dayjs'

interface IP {
  dataSpecs?: DataSpecs
  name: string
  label?: string
  width?: number
  required?: boolean
}

const SpecsForm: React.FC<IP> = ({ dataSpecs, name, width = 160, label, required = true }) => {
  const validator = (_rules: any, values: any) => {
    if (required && (values === undefined || values === '' || values === null)) {
      return Promise.reject(new Error(' '))
    }
    return Promise.resolve()
  }
  if (!dataSpecs) {
    return (
      <Form.Item name={name} label={label} rules={[{ validator }]}>
        <Input style={{ width }} placeholder="输入设定值" />
      </Form.Item>
    )
  }
  const { dataType, defaultValue, min, max, step, precise, unitName, length } = dataSpecs

  if (dataType === 'DATE') {
    return (
      <Form.Item
        name={name}
        label={label}
        initialValue={defaultValue ? dayjs(defaultValue) : undefined}
        rules={[{ validator }]}
      >
        <DatePicker style={{ width }} />
      </Form.Item>
    )
  }
  if (dataType === 'INT') {
    return (
      <Form.Item name={name} label={label} initialValue={defaultValue} rules={[{ validator }]}>
        <InputNumber
          placeholder={`输入范围：${min}~${max} ${step ? ' 步长：' + step : ''}`}
          min={min}
          max={max}
          step={step}
          precision={0}
          style={{ width }}
        />
      </Form.Item>
    )
  }
  if (dataType === 'FLOAT' || dataType === 'DOUBLE') {
    return (
      <Form.Item name={name} label={label} initialValue={defaultValue} rules={[{ validator }]}>
        <InputNumber
          placeholder={`输入范围：${min}~${max} ${precise ? ' 精度：' + precise : ''}`}
          min={min}
          max={max}
          precision={precise ?? undefined}
          style={{ width }}
        />
      </Form.Item>
    )
  }
  if (dataType === 'TEXT') {
    return (
      <Form.Item name={name} label={label} initialValue={defaultValue} rules={[{ validator }]}>
        <Input
          placeholder={`最大输入长度：${length}`}
          addonAfter={unitName}
          maxLength={length}
          style={{ width }}
        />
      </Form.Item>
    )
  }
  return (
    <Form.Item name={name} label={label} initialValue={defaultValue} rules={[{ validator }]}>
      <Input style={{ width }} placeholder="输入设定值" />
    </Form.Item>
  )
}
export default SpecsForm
