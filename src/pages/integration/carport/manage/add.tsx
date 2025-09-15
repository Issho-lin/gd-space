/*
 * @Author: linqibin
 * @Date: 2023-01-11 16:51:29
 * @LastEditors: liuyue
 * @LastEditTime: 2023-02-28 16:13:15
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal, Select } from '@/components'
import { Input } from 'antd'
import type { FormInstanceType } from '@/components/form/type'
import { useCallback, useEffect } from 'react'
import { CarportTypeOpt } from './const'
import { useApi } from '@/hooks'

interface IP {
  visible: boolean
  onCancel?: () => void
  form: FormInstanceType
  onFinish?: (values: any) => void
  projectOpt: OptionsType[]
  confirmLoading?: boolean
}

const AddForm: React.FC<IP> = ({ visible, onCancel, form, onFinish, projectOpt, confirmLoading }) => {
  const {
    Carport: { useParkingApi },
  } = useApi('Integration')
  const { fetchParkingOpt, parkingOpt, fetchParkingAreaOpt, parkingAreaOpt, setParkingAreaOpt } =
    useParkingApi()

  const onChangeProj = useCallback(
    (v) => {
      form.setFieldsValue({ parkId: undefined, projectArea: undefined })
      fetchParkingOpt({ projectId: v })
      setParkingAreaOpt([])
    },
    [fetchParkingOpt, form, setParkingAreaOpt],
  )

  const onChangeParking = useCallback(
    (v) => {
      form.setFieldsValue({ projectArea: undefined })
      fetchParkingAreaOpt({ parkingId: v })
    },
    [fetchParkingAreaOpt, form],
  )

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  const handleFinish = useCallback(
    (values: any) => {
      const projectName = projectOpt.find((item) => item.value === values.projectId)?.label
      const parkName = parkingOpt.find((item) => item.value === values.parkId)?.label
      onFinish?.({
        ...values,
        projectName,
        parkName,
      })
    },
    [onFinish, parkingOpt, projectOpt],
  )

  return (
    <Modal
      title="新增车位"
      open={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
      width={460}
      confirmLoading={confirmLoading}
    >
      <Form form={form} style={{ paddingRight: 27, paddingLeft: 10 }} onFinish={handleFinish}>
        <Form.Item
          label="项目名称"
          name="projectId"
          rules={[{ required: true, message: '请选择项目名称' }]}
        >
          <Select
            placeholder="请选择项目名称"
            options={projectOpt}
            showSearch
            optionFilterProp="label"
            onChange={onChangeProj}
          />
        </Form.Item>
        <Form.Item
          label="车场名称"
          name="parkId"
          rules={[{ required: true, message: '请选择车场名称' }]}
        >
          <Select
            placeholder="请选择车场名称"
            options={parkingOpt}
            showSearch
            optionFilterProp="label"
            onChange={onChangeParking}
          />
        </Form.Item>
        <Form.Item label="车场ID" name="parkId" rules={[{ required: true }]}>
          <Input placeholder="回显" disabled />
        </Form.Item>
        <Form.Item
          label="车场区域"
          name="projectArea"
          // rules={[{ required: true, message: '请选择车场区域' }]}
        >
          <Select
            placeholder="请选择车场区域"
            options={parkingAreaOpt}
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>
        <Form.Item
          label="车位类型"
          name="parkingPlaceType"
          rules={[{ required: true, message: '请选择车位类型' }]}
        >
          <Select placeholder="请选择车位类型" options={CarportTypeOpt} />
        </Form.Item>
        <Form.Item label="车位号" name="parkingPlaceCode" rules={[{ required: true }]}>
          <Input placeholder="请输入车位号" maxLength={50} />
        </Form.Item>
        <Form.Item label="车位所有人" name="owner">
          <Input placeholder="请输入车位所有人" maxLength={50} />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddForm
