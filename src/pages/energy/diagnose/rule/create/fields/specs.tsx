/*
 * @Author: linqibin
 * @Date: 2023-04-21 10:34:13
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-09 17:40:20
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form } from '@/components'
import { DatePicker, type FormListFieldData, Input, InputNumber } from 'antd'
import type { DataSpecs } from '@/api/operate/scene'
import dayjs from 'dayjs'

interface IP {
  dataSpecs?: DataSpecs
  fileName: string
  field: FormListFieldData
  label?: string
}

const SpecsForm: React.FC<IP> = ({ dataSpecs, fileName, field: { name, ...restField }, label }) => {
  if (!dataSpecs) {
    return (
      <Form.Item
        {...restField}
        name={[name, fileName]}
        rules={[{ required: true, message: '请输入' }]}
      >
        <Input placeholder="输入设定值" style={{ width: '100%' }} addonBefore={label} />
      </Form.Item>
    )
  }
  const { dataType, defaultValue, min, max, step, precise, unitName, length } = dataSpecs

  if (dataType === 'DATE') {
    return (
      <Form.Item
        {...restField}
        name={[name, fileName]}
        rules={[{ required: true, message: '请选择日期' }]}
        initialValue={defaultValue ? dayjs(defaultValue) : undefined}
      >
        <DatePicker style={{ width: '100%' }} />
      </Form.Item>
    )
  }
  if (dataType === 'INT') {
    return (
      <Form.Item
        {...restField}
        name={[name, fileName]}
        rules={[{ required: true, message: '请输入整型数字' }]}
        initialValue={defaultValue}
      >
        <InputNumber
          placeholder={min && max ? `输入范围：${min}~${max} ${step ? ' 步长：' + step : ''}` : ''}
          min={min}
          max={max}
          step={step}
          precision={0}
          style={{ width: '100%' }}
          addonBefore={label}
        />
      </Form.Item>
    )
  }
  if (dataType === 'FLOAT' || dataType === 'DOUBLE') {
    return (
      <Form.Item
        {...restField}
        name={[name, fileName]}
        rules={[{ required: true, message: '请输入浮点数字' }]}
        initialValue={defaultValue}
      >
        <InputNumber
          placeholder={
            min && max ? `输入范围：${min}~${max} ${precise ? ' 精度：' + precise : ''}` : ''
          }
          min={min}
          max={max}
          precision={precise ?? undefined}
          style={{ width: '100%' }}
          addonBefore={label}
        />
      </Form.Item>
    )
  }
  if (dataType === 'TEXT') {
    return (
      <Form.Item
        {...restField}
        name={[name, fileName]}
        rules={[{ required: true, message: '请输入文本' }]}
        initialValue={defaultValue}
      >
        <Input
          placeholder={`最大输入长度：${length}`}
          addonAfter={unitName}
          maxLength={length}
          style={{ width: '100%' }}
          addonBefore={label}
        />
      </Form.Item>
    )
  }
  return (
    <Form.Item
      {...restField}
      name={[name, fileName]}
      rules={[{ required: true, message: '请输入设定值' }]}
      initialValue={defaultValue}
    >
      <Input placeholder="输入设定值" style={{ width: '100%' }} addonBefore={label} />
    </Form.Item>
  )
}
export default SpecsForm
