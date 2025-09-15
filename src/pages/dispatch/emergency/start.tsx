/*
 * @Author: linqibin
 * @Date: 2024-08-05 09:04:27
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-05 11:51:07
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { ReqStartPlan } from '@/api/dispatch/emergency'
import { Modal, Select } from '@components'
import { useApi } from '@hooks'
import { Form, Input, type FormInstance } from 'antd'
import { useEffect, useMemo } from 'react'

export type FieldType = {
  recordDesc: string
  deviceId: string
  devicePosition: string
  areaCode: string
  buildingId: number
  floorId: number
}

interface IProps {
  visible: boolean
  onCancel?: VoidFunction
  confirmLoading?: boolean
  form: FormInstance
  onFinish?: (value: ReqStartPlan) => void
  projectId?: number
}

const StartModal: React.FC<IProps> = ({
  visible,
  onCancel,
  confirmLoading,
  form,
  onFinish,
  projectId,
}) => {
  const { useProjectAreaList } = useApi('ProjectArea')
  const { getProjectAreaList, projectAreaOptions } = useProjectAreaList()

  useEffect(() => {
    if (!projectId || !visible) {
      return
    }
    getProjectAreaList({ projectId })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId, visible])

  const { useFetchFloorTreeApi } = useApi('Common')
  const { buildingTree, buildingOptions, fetchFloorTreeOptions } = useFetchFloorTreeApi()

  const areaCode = Form.useWatch('areaCode', form)
  const buildingId = Form.useWatch('buildingId', form)
  const floorId = Form.useWatch('floorId', form)
  const deviceId = Form.useWatch('deviceId', form)

  useEffect(() => {
    if (projectId && areaCode) {
      fetchFloorTreeOptions({ projectId, areaCode })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [areaCode, projectId])

  const floorOptions = useMemo(() => {
    const ary: any = []
    const buildValue: any = buildingTree.find((item: any) => item?.buildingId === buildingId)
    if (buildValue?.children) {
      buildValue?.children?.map((item: { floorName: any; floorId: any }) => {
        ary.push({
          label: item.floorName,
          value: item.floorId,
        })
      })
    }
    return ary
  }, [buildingTree, buildingId])

  const { useFloorDeviceApi } = useApi('DeviceManage')
  const { getDeviceListByFloor, deviceList } = useFloorDeviceApi()

  useEffect(() => {
    if (!projectId || !floorId) {
      return
    }
    getDeviceListByFloor({ projectId, areaCode, buildingId, floorId })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [areaCode, buildingId, floorId, projectId])

  useEffect(() => {
    const curDevice = deviceList?.find((item) => item.value === deviceId)
    if (!curDevice) {
      form.resetFields(['devicePosition'])
    } else {
      form.setFieldValue('devicePosition', curDevice.extra.position)
    }
  }, [deviceId, deviceList, form])

  const onSubmit = (data: FieldType) => {
    const areaName = projectAreaOptions.find((item) => item.value === areaCode)?.label as string
    const buildingName = buildingOptions.find((item) => item.value === buildingId)?.label
    const floorName = floorOptions.find((item) => item.value === floorId)?.label
    const deviceName = deviceList?.find((item) => item.value === deviceId)?.label as string
    onFinish?.({
      ...data,
      areaName,
      buildingName,
      floorName,
      deviceName,
    })
  }

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      confirmLoading={confirmLoading}
      onOk={() => form.submit()}
      title="编辑预案信息"
      okText="启动预案"
    >
      <Form form={form} onFinish={onSubmit} labelCol={{ span: 6 }} wrapperCol={{ span: 14 }}>
        <Form.Item label="事故描述" name="recordDesc" rules={[{ required: true }]}>
          <Input placeholder="请输入事故描述" maxLength={200} showCount />
        </Form.Item>
        <Form.Item
          label="选择区域"
          name="areaCode"
          rules={[{ required: true, message: '请选择区域' }]}
        >
          <Select
            options={projectAreaOptions}
            placeholder="请选择区域"
            onChange={() => {
              form.resetFields(['buildingId', 'floorId', 'deviceId'])
            }}
          />
        </Form.Item>
        <Form.Item
          label="选择楼栋"
          name="buildingId"
          rules={[{ required: true, message: '请选择楼栋' }]}
        >
          <Select
            options={buildingOptions}
            placeholder="请选择楼栋"
            onChange={() => {
              form.resetFields(['floorId', 'deviceId'])
            }}
          />
        </Form.Item>
        <Form.Item
          label="选择楼层"
          name="floorId"
          rules={[{ required: true, message: '请选择楼层' }]}
        >
          <Select
            options={floorOptions}
            placeholder="请选择楼层"
            onChange={() => {
              form.resetFields(['deviceId'])
            }}
          />
        </Form.Item>
        <Form.Item
          label="选择设备"
          name="deviceId"
          rules={[{ required: true, message: '请选择设备' }]}
        >
          <Select options={deviceList} placeholder="请选择设备" />
        </Form.Item>
        <Form.Item label="详细位置" name="devicePosition">
          <Input placeholder="请输入详细位置" />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default StartModal
