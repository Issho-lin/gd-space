import { Select, Text } from '@components'
import { Col, Form, type FormListFieldData, type FormInstance } from 'antd'
import {
  SPECS_CONDITIONS_OPTIONS,
  SPECS_LIST_CONDITIONS_OPTIONS,
  SPECS_LIST_TYPE_SET,
} from './const'
import { useEffect, useMemo } from 'react'
import SpecsForm from './specs'
import type { Properties as IProperties } from '@/api/operate/scene'

interface IProps {
  field: FormListFieldData
  formListName: string
  data: IProperties[]
  form: FormInstance
}

const Properties: React.FC<IProps> = ({
  field: { key, name, ...restField },
  formListName,
  data,
  form,
}) => {
  const attrCode = Form.useWatch([formListName, name, 'attrCode'])
  const attrValue = Form.useWatch([formListName, name, 'attrValue'])
  // 选择属性
  const attrItem = useMemo(() => {
    if (!attrCode) {
      return null
    }
    return data.find((item) => item.identifier === attrCode)
  }, [attrCode, data])
  // 属性名选项
  const attrNameOpt = useMemo(() => {
    return data.map((item) => ({
      value: item.identifier,
      label: item.name,
      extra: item,
    }))
  }, [data])
  // 条件选项
  const attrConditionOpt = useMemo(() => {
    if (!attrItem?.dataType) {
      return []
    }
    if (SPECS_LIST_TYPE_SET.has(attrItem.dataType)) {
      return SPECS_CONDITIONS_OPTIONS
    }
    return SPECS_LIST_CONDITIONS_OPTIONS
  }, [attrItem?.dataType])
  // 值选项
  const attrValueOpt = useMemo(() => {
    return (
      data
        .find((item) => item.identifier === attrItem?.identifier)
        ?.dataSpecsList?.map((item) => ({
          value: item.value,
          label: `${item.name}-${item.value}`,
          extra: item,
        })) ?? []
    )
  }, [data, attrItem?.identifier])

  useEffect(() => {
    const attrName = attrItem?.name
    form.setFieldValue([formListName, name, 'attrName'], attrName)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attrItem?.name])

  useEffect(() => {
    if (SPECS_LIST_TYPE_SET.has(attrItem?.dataType ?? '')) {
      const attrValueName = attrValueOpt.find((item) => item.value === attrValue)?.label
      form.setFieldValue([formListName, name, 'attrValueName'], attrValueName)
    } else {
      form.setFieldValue([formListName, name, 'attrValueName'], attrValue)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attrItem?.dataType, attrValue, attrValueOpt])

  return (
    <>
      <Col span={6}>
        <Form.Item {...restField} name={[name, 'attrCode']} rules={[{ required: true }]}>
          <Select
            options={attrNameOpt}
            onChange={() => {
              form.resetFields([
                [formListName, name, 'attrCondition'],
                [formListName, name, 'attrValue'],
              ])
            }}
          />
        </Form.Item>
      </Col>
      <Col span={0}>
        <Form.Item {...restField} name={[name, 'attrName']}>
          <Text />
        </Form.Item>
      </Col>
      {formListName !== 'excute' && (
        <Col span={6}>
          <Form.Item {...restField} name={[name, 'attrCondition']} rules={[{ required: true }]}>
            <Select options={attrConditionOpt} />
          </Form.Item>
        </Col>
      )}
      {SPECS_LIST_TYPE_SET.has(attrItem?.dataType ?? '') ? (
        <Col span={6}>
          <Form.Item {...restField} name={[name, 'attrValue']} rules={[{ required: true }]}>
            <Select options={attrValueOpt} style={{ width: '100%' }} />
          </Form.Item>
        </Col>
      ) : (
        <Col span={6}>
          <SpecsForm
            field={{ key, name, ...restField }}
            fileName="attrValue"
            dataSpecs={attrItem?.dataSpecs}
          />
        </Col>
      )}
      <Col span={0}>
        <Form.Item
          {...restField}
          name={[name, 'attrValueName']}
          rules={[{ required: false }]}
          label="属性值名称"
        >
          <Text />
        </Form.Item>
      </Col>
    </>
  )
}
export default Properties
