/*
 * @Author: linqibin
 * @Date: 2024-07-09 10:49:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-11 11:17:50
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Select, Text } from '@components'
import { useApi } from '@hooks'
import { Cascader, Col, Form, type FormInstance, type FormListFieldData } from 'antd'
import type { DataNode } from 'antd/es/tree'
import { useEffect, useMemo } from 'react'

interface IProps {
  field: FormListFieldData
  productTree?: DataNode[]
  formListName: string
  projectId: number
  form: FormInstance
}

const Device: React.FC<IProps> = ({
  field: { name, ...restField },
  productTree,
  formListName,
  projectId,
  form,
}) => {
  const { useDeviceApi } = useApi('Scene')
  const { fetchDeviceList, deviceList } = useDeviceApi()

  const productLevel = Form.useWatch([formListName, name, 'productLevel'])
  const [categoryId, subCategoryId, productId] = productLevel ?? []

  useEffect(() => {
    if (!projectId || !productId) {
      return
    }
    fetchDeviceList({
      pageNum: 1,
      pageSize: 10000,
      projectId,
      categoryId,
      subCategoryId,
      productId,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productLevel, projectId])

  const deviceOptions = useMemo(() => {
    if (!deviceList?.length) {
      return []
    }
    return deviceList.map((item) => ({
      label: item.deviceName,
      value: item.deviceId,
      extra: item,
    }))
  }, [deviceList])

  return (
    <>
      <Col span={8}>
        <Form.Item
          {...restField}
          name={[name, 'productLevel']}
          rules={[{ required: true }]}
          label="所属产品"
        >
          <Cascader
            // changeOnSelect
            options={productTree?.[0]?.children ?? []}
            onChange={() => {
              form.resetFields([
                [formListName, name, 'deviceId'],
                [formListName, name, 'deviceName'],
                [formListName, name, 'productCode'],
                [formListName, name, 'deviceTriggerType'],
                [formListName, name, 'attrCode'],
                [formListName, name, 'attrCondition'],
                [formListName, name, 'attrValue'],
              ])
            }}
          />
        </Form.Item>
      </Col>
      <Col span={8}>
        <Form.Item
          {...restField}
          name={[name, 'deviceId']}
          rules={[{ required: true }]}
          label="设备名称"
        >
          <Select
            options={deviceOptions}
            onChange={(_e, item) => {
              // @ts-ignore
              form.setFieldValue([formListName, name, 'productCode'], item?.extra?.productCode)
              // @ts-ignore
              form.setFieldValue([formListName, name, 'deviceName'], item?.extra?.deviceName)
              form.resetFields([
                [formListName, name, 'deviceTriggerType'],
                [formListName, name, 'attrCode'],
                [formListName, name, 'attrCondition'],
                [formListName, name, 'attrValue'],
              ])
            }}
          />
        </Form.Item>
      </Col>
      <Col span={0}>
        <Form.Item
          {...restField}
          name={[name, 'productCode']}
          rules={[{ required: false }]}
          label="产品编码"
        >
          <Text />
        </Form.Item>
      </Col>
      <Col span={0}>
        <Form.Item
          {...restField}
          name={[name, 'deviceName']}
          rules={[{ required: false }]}
          label="设备名称"
        >
          <Text />
        </Form.Item>
      </Col>
    </>
  )
}
export default Device
