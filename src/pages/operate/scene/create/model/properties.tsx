/*
 * @Author: linqibin
 * @Date: 2023-04-20 17:43:25
 * @LastEditors: linqibin
 * @LastEditTime: 2023-04-25 11:20:16
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Select } from '@/components'
import type { FormInstance } from 'antd'
import type { DataSpecs, Properties } from '@/api/operate/scene'
import { useMemo, useState } from 'react'
import SpecsForm from './specs'
import { SpecsConditionOpt, SpecsListConditionOpt, SpecsListMap } from './const'

interface IP {
  data: Properties[]
  form: FormInstance
  onFinish?: (value: any) => void
  action: 'trigger' | 'limit' | 'execute'
}

const PropertiesForm: React.FC<IP> = ({ data, form, onFinish, action }) => {
  // 属性数据类型
  const [dataType, setDataType] = useState('')
  // 属性标识符
  const [identifier, setIdentifier] = useState('')
  //   属性dataSpecs
  const [dataSpecs, setDataSpecs] = useState<DataSpecs>()
  // 属性名选项
  const attrNameOpt = useMemo(() => {
    return data.map((item) => ({
      value: item.identifier,
      label: item.name,
      extra: item,
    }))
  }, [data])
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
      attrCondition: undefined,
      attrConditionValue: undefined,
    })
  }
  //   条件选项
  const attrConditionOpt = useMemo(() => {
    if (!dataType || SpecsListMap.has(dataType)) {
      return SpecsConditionOpt
    }
    return SpecsListConditionOpt
  }, [dataType])
  //   值选项
  const attrConditionValueOpt = useMemo(() => {
    return (
      data
        .find((item) => item.identifier === identifier)
        ?.dataSpecsList?.map((item) => ({
          value: item.value,
          label: `${item.name}-${item.value}`,
          extra: item,
        })) ?? []
    )
  }, [data, identifier])
  // 提交
  const onSubmit = (value: any) => {
    const attrName = attrNameOpt.find((item) => item.value === value.attrCode)?.label
    const attrValueName = attrConditionValueOpt.find(
      (item) => item.value === value.attrConditionValue || item.value === value.attrValue,
    )?.label
    onFinish?.({
      ...value,
      attrName,
      attrValueName:
        attrValueName ?? (action === 'execute' ? value.attrValue : value.attrConditionValue),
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
    <Form form={form} layoutMode="inline" onFinish={onSubmit}>
      <Form.Item name="attrCode" rules={[{ validator }]}>
        <Select
          placeholder="属性名称"
          options={attrNameOpt}
          style={{ width: 160 }}
          onChange={onChangeName}
        />
      </Form.Item>
      {action !== 'execute' ? (
        <>
          <Form.Item name="attrCondition" rules={[{ validator }]}>
            <Select placeholder="条件" options={attrConditionOpt} style={{ width: 160 }} />
          </Form.Item>
          {SpecsListMap.has(dataType) ? (
            <Form.Item name="attrConditionValue" rules={[{ validator }]}>
              <Select placeholder="属性值" options={attrConditionValueOpt} style={{ width: 160 }} />
            </Form.Item>
          ) : (
            <SpecsForm name="attrConditionValue" dataSpecs={dataSpecs} />
          )}
        </>
      ) : SpecsListMap.has(dataType) ? (
        <Form.Item name="attrValue" rules={[{ validator }]}>
          <Select placeholder="属性值" options={attrConditionValueOpt} style={{ width: 160 }} />
        </Form.Item>
      ) : (
        <SpecsForm name="attrValue" dataSpecs={dataSpecs} />
      )}
    </Form>
  )
}
export default PropertiesForm
