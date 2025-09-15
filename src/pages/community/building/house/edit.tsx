/*
 * @Author: linqibin
 * @Date: 2022-05-18 09:10:19
 * @LastEditors: linqibin
 * @LastEditTime: 2022-05-23 09:23:34
 * @Description: 编辑-修改设备房
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Modal, Form, Select } from '@/components'
import { useCallback, useEffect, useState } from 'react'
import { useApi } from '@/hooks'
import type { FormInstanceType } from '@/components/form/type'

type PropsType = {
  visible: boolean
  form: FormInstanceType
  onCancel?: () => void
  onFinish?: (v: any) => void
}

const Edit: React.FC<PropsType> = ({ visible, form, onCancel, onFinish }) => {
  const { useBuildingDeviceHouseApi } = useApi('BuildingDevice')
  const { fetchBuildingDeviceHouse } = useBuildingDeviceHouseApi()

  const [houseParent, setHouseParent] = useState<any[]>([])
  const [house, setHouse] = useState<any[]>([])

  const fetchHouse = useCallback(
    async (parentId: number) => {
      const projectId = form.getFieldValue('systemProjectId')
      if (!projectId) {
        return
      }
      const res2 = await fetchBuildingDeviceHouse({
        projectId,
        houseLevel: 2,
        parentId,
      })
      if (!res2) {
        return
      }
      setHouse(
        res2.map((item) => ({
          label: item.houseName,
          value: item.id,
        })),
      )
    },
    [fetchBuildingDeviceHouse, form],
  )

  const fetchOptions = useCallback(async () => {
    const projectId = form.getFieldValue('systemProjectId')
    if (!projectId) {
      return
    }
    const res = await fetchBuildingDeviceHouse({
      projectId,
      houseLevel: 1,
      parentId: null,
    })
    if (!res) {
      return
    }
    setHouseParent(
      res.map((item) => ({
        label: item.houseName,
        value: item.id,
      })),
    )
    const parentId = form.getFieldValue('areaParentId')
    if (!parentId) {
      return
    }
    fetchHouse(parentId)
  }, [fetchBuildingDeviceHouse, fetchHouse, form])

  const onChangeHouseParent = useCallback(
    (e) => {
      console.log(e)
      fetchHouse(e.key)
      form.setFieldsValue({
        area: undefined,
      })
    },
    [fetchHouse, form],
  )

  const handleFinish = useCallback(
    (v) => {
      const id = form.getFieldValue('id')
      const { areaParent, area } = v
      onFinish?.({
        id,
        areaId: area.value,
        areaName: area.label,
        areaParentId: areaParent.value,
        areaParentName: areaParent.label,
      })
    },
    [form, onFinish],
  )

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    } else {
      fetchOptions()
    }
  }, [fetchOptions, form, visible])
  return (
    <Modal visible={visible} title="编辑" onCancel={onCancel} onOk={() => form.submit()}>
      <Form form={form} width="80%" style={{ margin: 'auto' }} onFinish={handleFinish}>
        <Form.Item name="deviceName" label="设备名称">
          <span>{form.getFieldValue('deviceName')}</span>
        </Form.Item>
        <Form.Item name="deviceId" label="设备ID">
          <span>{form.getFieldValue('deviceId')}</span>
        </Form.Item>
        <Form.Item
          name="areaParent"
          label="设备房分组"
          rules={[{ required: true, message: '请选择设备房分组' }]}
        >
          <Select
            options={houseParent}
            onChange={onChangeHouseParent}
            placeholder="请选择设备房分组"
            labelInValue
          />
        </Form.Item>
        <Form.Item
          name="area"
          label="设备房间"
          rules={[{ required: true, message: '请选择设备房间' }]}
        >
          <Select options={house} placeholder="请选择设备房间" labelInValue />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default Edit
