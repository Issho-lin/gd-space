/*
 * @Author: linqibin
 * @Date: 2024-07-09 14:34:46
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-09 16:51:55
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Select } from '@components'
import { Col, Form, type FormInstance, type FormListFieldData, Row } from 'antd'
import { useEffect, useMemo } from 'react'
import {
  DEVICE_STATUS_OPTIONS,
  EXCUTE_DEVICE_TRIGGER_TYPE,
  EXCUTE_DEVICE_TRIGGER_TYPE_OPTIONS,
  LIMIT_DEVICE_TRIGGER_TYPE,
  LIMIT_DEVICE_TRIGGER_TYPE_OPTIONS,
} from './const'
import { useApi } from '@hooks'
import Properties from './properties'
import Services from './services'

interface IProps {
  field: FormListFieldData
  formListName: string
  //   projectId: number
  form: FormInstance
}

const Condition: React.FC<IProps> = ({
  field: { key, name, ...restField },
  formListName,
  form,
}) => {
  const productCode = Form.useWatch([formListName, name, 'productCode'])
  const deviceTriggerType = Form.useWatch([formListName, name, 'deviceTriggerType'])

  const { useThingModelApi } = useApi('Scene')
  const { fetchThingModel, properties, services } = useThingModelApi()

  useEffect(() => {
    if (!productCode) {
      return
    }
    fetchThingModel({ productCode })
  }, [fetchThingModel, productCode])

  const DEVICE_TRIGGER_TYPE_OPTIONS = useMemo(() => {
    if (!productCode) {
      return []
    }
    if (formListName === 'limit') {
      return properties?.length
        ? LIMIT_DEVICE_TRIGGER_TYPE_OPTIONS
        : LIMIT_DEVICE_TRIGGER_TYPE_OPTIONS.filter(
            (item) => item.value === LIMIT_DEVICE_TRIGGER_TYPE.STATUS,
          )
    }
    if (properties?.length && services?.length) {
      return EXCUTE_DEVICE_TRIGGER_TYPE_OPTIONS
    }
    if (properties?.length) {
      return EXCUTE_DEVICE_TRIGGER_TYPE_OPTIONS.filter(
        (item) => item.value === EXCUTE_DEVICE_TRIGGER_TYPE.PROPERTY,
      )
    }
    if (services?.length) {
      return EXCUTE_DEVICE_TRIGGER_TYPE_OPTIONS.filter(
        (item) => item.value === EXCUTE_DEVICE_TRIGGER_TYPE.SERVICE,
      )
    }
    return []
  }, [formListName, productCode, properties?.length, services?.length])

  return (
    <Col span={24}>
      <Form.Item
        labelCol={{ span: 27 }}
        wrapperCol={{ span: 213 }}
        style={{ marginBottom: 0 }}
        label="配置条件"
        required
      >
        <Row gutter={10}>
          <Col span={6}>
            <Form.Item
              {...restField}
              name={[name, 'deviceTriggerType']}
              rules={[{ required: true }]}
            >
              <Select options={DEVICE_TRIGGER_TYPE_OPTIONS} />
            </Form.Item>
          </Col>
          {(deviceTriggerType === LIMIT_DEVICE_TRIGGER_TYPE.PROPERTY ||
            deviceTriggerType === EXCUTE_DEVICE_TRIGGER_TYPE.PROPERTY) && (
            <Properties
              field={{ key, name, ...restField }}
              form={form}
              formListName={formListName}
              data={properties}
            />
          )}
          {deviceTriggerType === LIMIT_DEVICE_TRIGGER_TYPE.STATUS && (
            <Col span={6}>
              <Form.Item {...restField} name={[name, 'statusTrigger']} rules={[{ required: true }]}>
                <Select options={DEVICE_STATUS_OPTIONS} />
              </Form.Item>
            </Col>
          )}
          {deviceTriggerType === EXCUTE_DEVICE_TRIGGER_TYPE.SERVICE && (
            <Services
              field={{ key, name, ...restField }}
              form={form}
              formListName={formListName}
              data={services}
            />
          )}
        </Row>
      </Form.Item>
    </Col>
  )
}
export default Condition
