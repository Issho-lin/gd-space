/*
 * @Author: linqibin
 * @Date: 2024-07-10 14:58:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-12 14:38:09
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Select, SelectWithPrefix, Text } from '@components'
import { Col, Form, type FormListFieldData, type FormInstance } from 'antd'
import { SPECS_LIST_TYPE_SET } from './const'
import { useEffect, useMemo } from 'react'
import SpecsForm from './specs'
import type { Services as IServices } from '@/api/operate/scene'
import React from 'react'

interface IProps {
  field: FormListFieldData
  formListName: string
  data: IServices[]
  //   projectId: number
  form: FormInstance
}

const Services: React.FC<IProps> = ({
  field: { key, name, ...restField },
  formListName,
  data,
  form,
}) => {
  const serviceCode = Form.useWatch([formListName, name, 'serviceCode'])
  // 选择属性
  const serviceItem = useMemo(() => {
    if (!serviceCode) {
      return null
    }
    return data.find((item) => item.identifier === serviceCode)
  }, [serviceCode, data])
  // 事件名选项
  const serviceNameOpt = useMemo(() => {
    return data.map((item) => ({
      value: item.identifier,
      label: item.serviceName,
      extra: item,
    }))
  }, [data])
  // 输入参数key选项
  const serviceInputKeyOpt = useMemo(() => {
    return (
      data
        .find((item) => item.identifier === serviceItem?.identifier)
        ?.inputParams?.map((item) => ({
          value: item.identifier,
          label: item.name,
          extra: item,
        })) ?? []
    )
  }, [data, serviceItem?.identifier])

  useEffect(() => {
    form.setFieldValue(
      [formListName, name, 'serviceInputKeys'],
      serviceInputKeyOpt.map((item) => item.value).join(','),
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serviceInputKeyOpt])

  useEffect(() => {
    const serviceName = serviceItem?.serviceName
    form.setFieldValue([formListName, name, 'serviceName'], serviceName)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serviceItem?.serviceName])

  return (
    <>
      <Col span={6}>
        <Form.Item {...restField} name={[name, 'serviceCode']} rules={[{ required: true }]}>
          <Select options={serviceNameOpt} />
        </Form.Item>
      </Col>
      <Col span={0}>
        <Form.Item {...restField} name={[name, 'serviceName']}>
          <Text />
        </Form.Item>
      </Col>
      <Col span={0}>
        <Form.Item {...restField} name={[name, 'serviceInputKeys']}>
          <Text />
        </Form.Item>
      </Col>
      {serviceInputKeyOpt.map((item) => (
        <Col span={6} key={item.value}>
          {SPECS_LIST_TYPE_SET.has(item.extra.dataType) ? (
            <Form.Item {...restField} name={[name, item.value]} rules={[{ required: true }]}>
              <SelectWithPrefix
                options={
                  item.extra.dataSpecsList?.map((l) => ({ value: l.value, label: l.name })) ?? []
                }
                addonBefore={item.label}
                style={{ width: '100%' }}
              />
            </Form.Item>
          ) : (
            <SpecsForm
              field={{ key, name, ...restField }}
              fileName={item.value}
              dataSpecs={item.extra.dataSpecs}
              label={item.label}
            />
          )}
        </Col>
      ))}
    </>
  )
}
export default Services
