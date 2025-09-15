/*
 * @Author: linqibin
 * @Date: 2023-03-06 17:24:45
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-06 18:01:24
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Loading, Modal, Select } from '@/components'
import type { FormInstance } from 'antd'
import { Checkbox } from 'antd'
// import Uploader from './upload'
import { useApi } from '@/hooks'
import { useEffect } from 'react'

interface IP {
  visible: boolean
  onCancel?: () => void
  form: FormInstance
  onFinish?: (values: any) => void
  operate: 'add' | 'edit'
  areaId?: number
  confirmLoading?: boolean
}

const Edit: React.FC<IP> = ({ visible, onCancel, form, onFinish, operate, areaId, confirmLoading }) => {
  const {
    LightingSystem: { useLightingSystemDeviceApi },
  } = useApi('Lighting')
  const { fetchDeviceByArea, deviceList, deviceData, setDeviceData, fetchDeviceData, loading } =
    useLightingSystemDeviceApi()

  const onChangeDevice = (v: number, opt: any) => {
    console.log(opt)
    fetchDeviceData({ deviceId: v })
  }

  useEffect(() => {
    if (!areaId) {
      return
    }
    fetchDeviceByArea({
      areaId,
    })
  }, [areaId, fetchDeviceByArea])

  useEffect(() => {
    if (!visible) {
      form.resetFields()
      setDeviceData([])
    }
  }, [form, setDeviceData, visible])

  useEffect(() => {
    if (!visible || operate === 'add') {
      return
    }
    const deviceId = form.getFieldValue('deviceId')
    if (deviceId) {
      fetchDeviceData({ deviceId })
    }
  }, [fetchDeviceData, form, operate, visible])

  const handleFinish = (values: any) => {
    const { label: deviceName, extra: categoryKey } =
      deviceList.find((item) => item.value === values.deviceId) || {}
    onFinish?.({
      ...values,
      deviceName,
      categoryKey,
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
          name="deviceId"
          rules={[{ required: true, message: '请选择关联设备' }]}
        >
          <Select
            options={deviceList}
            disabled={operate === 'edit'}
            showSearch
            optionFilterProp="label"
            placeholder="请选择关联设备"
            onChange={onChangeDevice}
          />
        </Form.Item>
        {/* <Form.Item label="设备名称" name="deviceName" rules={[{ required: true }]}>
          <Input placeholder="请输入设备名称" />
        </Form.Item> */}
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
          // rules={[{ required: true, message: '请勾选设备数据' }]}
        >
          <Checkbox.Group>
            {deviceData.map((item) => {
              const key = `${item.productId}_${item.deviceId}_${item.property}`
              return (
                <Checkbox key={key} value={key}>
                  {item.propertyName}
                </Checkbox>
              )
            })}
          </Checkbox.Group>
        </Form.Item>
      </Form>
      <Loading show={loading}/>
    </Modal>
  )
}
export default Edit
