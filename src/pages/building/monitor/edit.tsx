/*
 * @Author: linqibin
 * @Date: 2023-03-06 17:24:45
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-10 14:57:11
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Loading, Modal, Select } from '@/components'
import type { FormInstance } from 'antd'
import { Checkbox, Col, Input, Row } from 'antd'
// import Uploader from './upload'
import { useApi } from '@/hooks'
import { useEffect, useMemo, useState } from 'react'
import { SUB_TO_CATEGORY_MAP } from '../const'

interface IP {
  visible: boolean
  onCancel?: () => void
  form: FormInstance
  onFinish?: (values: any) => void
  projectId?: number
  subCategoryId: string
  operate: 'add' | 'edit'
  confirmLoading?: boolean
}

const Edit: React.FC<IP> = ({
  visible,
  onCancel,
  form,
  onFinish,
  projectId,
  subCategoryId,
  operate,
  confirmLoading,
}) => {
  const {
    Monitor: { useSystemDeviceApi },
  } = useApi('Buildings')
  const {
    fetchSystemDeviceList,
    sysDevOpt,
    fetchSystemDeviceProp,
    sysDeviceProp,
    setSysDeviceProp,
    devPropLoading,
  } = useSystemDeviceApi()

  const [deviceCode, setDeviceCode] = useState<string>()
  const [devName, setDevName] = useState<string>()
  const [showProductImage, setShowProductImage] = useState<string>()

  const categoryId = useMemo(() => {
    return SUB_TO_CATEGORY_MAP.get(subCategoryId as string)
  }, [subCategoryId])

  const onChangeDevice = (_v: number, opt: any) => {
    console.log(opt)
    setDeviceCode(opt.code)
    setDevName(opt.label)
    setShowProductImage(opt.imgurl)
  }

  useEffect(() => {
    if (!visible || operate === 'add') {
      return
    }
    const code = form.getFieldValue('deviceCode')
    const name = form.getFieldValue('devName')
    const img = form.getFieldValue('showProductImage')
    setDeviceCode(code)
    setDevName(name)
    setShowProductImage(img)
  }, [form, operate, visible])

  useEffect(() => {
    if (!projectId || !visible || !categoryId) {
      return
    }
    fetchSystemDeviceList({
      projectId,
      categoryId,
      subCategoryId,
    })
  }, [categoryId, fetchSystemDeviceList, projectId, subCategoryId, visible])

  useEffect(() => {
    if (!deviceCode || !projectId) {
      return
    }
    fetchSystemDeviceProp({
      projectId,
      deviceCode,
    })
  }, [deviceCode, fetchSystemDeviceProp, projectId])

  useEffect(() => {
    if (!visible) {
      form.resetFields()
      setDeviceCode('')
      setSysDeviceProp([])
    }
  }, [form, setSysDeviceProp, visible])

  const handleFinish = (values: any) => {
    onFinish?.({
      ...values,
      devName,
      deviceCode,
      showProductImage,
    })
  }

  return (
    <Modal
      title={operate === 'add' ? '添加' : '编辑'}
      open={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        width={460}
        onFinish={handleFinish}
        layout={{ labelCol: { span: 7 }, wrapperCol: { span: 14 } }}
      >
        <Form.Item
          label="关联设备"
          name="devId"
          rules={[{ required: true, message: '请选择关联设备' }]}
        >
          {operate === 'add' ? (
            <Select options={sysDevOpt} placeholder="请选择关联设备" onChange={onChangeDevice} />
          ) : (
            <span>{form.getFieldValue('devName')}</span>
          )}
        </Form.Item>
        <Form.Item label="设备名称" name="deviceName" rules={[{ required: true }]}>
          <Input placeholder="请输入设备名称" />
        </Form.Item>
        {/* <Form.Item
          label="设备示意图"
          name="picUrl"
          // rules={[{ required: true, message: '请上传设备示意图' }]}
        >
          <Uploader />
        </Form.Item> */}
        <Form.Item
          label="设备数据"
          name="ids"
          rules={[{ required: true, message: '请勾选设备数据' }]}
        >
          <Checkbox.Group>
            <Row>
              {sysDeviceProp?.map((item) => (
                <Col key={item.id} span={12}>
                  <Checkbox value={item.id}>{item.dataItemName}</Checkbox>
                </Col>
              ))}
            </Row>
          </Checkbox.Group>
        </Form.Item>
      </Form>
      <Loading show={devPropLoading} />
    </Modal>
  )
}
export default Edit
