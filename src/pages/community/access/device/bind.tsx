/*
 * @Author: linqibin
 * @Date: 2022-01-18 17:10:09
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-01 11:35:23
 * @Description: 门禁设备-绑定
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import { Form, Modal, Map, Search } from '@/components'
import { Checkbox, Col, Input, Radio, Row, Select } from 'antd'
import { useApi, useMap } from '@/hooks'
import styles from './bind.module.less'
import type { FormInstanceType } from '@/components/form/type'
import type { ConstantsType, FetchConstantsParams } from '@/api/common'
import { Marker } from '@uiw/react-amap-marker'

const Bind: React.FC<{
  showModal: boolean
  onCancel?: () => void
  form: FormInstanceType
  projectId?: number
  id?: number
  title?: string
  onSuccess?: (values: any) => void
  actionType: 'edit' | 'bind'
}> = ({ showModal, onCancel, form, projectId, id, title, onSuccess, actionType }) => {
  const { useFetchConstantsApi, useFetchBuildingOptionsApi } = useApi('Common')
  const { useAccessDeviceApi } = useApi('AccessDevice')
  const { fetchConstants } = useFetchConstantsApi()
  const { fetchBuildingOptions, buildingOptions } = useFetchBuildingOptionsApi()
  const { dispatchSaveOrUpdateDevice, confirmLoading } = useAccessDeviceApi()

  const { amap, lat, lng, handleMapClick, handleSearchAddress, initGnote, marker } = useMap()

  const [openModes, setOpenModes] = useState<ConstantsType[]>([])
  const [accessTypes, setAccessTypes] = useState<ConstantsType[]>([])
  const [searchAddress, setSearchAddress] = useState('')

  const fetchOptions = useCallback(
    async (
      type: FetchConstantsParams,
      setOptions: React.Dispatch<React.SetStateAction<ConstantsType[]>>,
    ) => {
      const res = await fetchConstants(type)
      setOptions(res)
    },
    [fetchConstants],
  )

  const onFinish = useCallback(
    (values) => {
      if (!projectId || !id) {
        return
      }
      const build = JSON.parse(values.build)
      const accessType = JSON.parse(values.accessType)
      const openMode = values.openMode?.map((item: string) => JSON.parse(item))
      const openModeId = openMode.map((item: { id: any }) => item.id).join(',')
      const openModeName = openMode.map((item: { name: any }) => item.name).join('/')

      const params = {
        ...values,
        longitude: lng,
        latitude: lat,
        openMode: openModeId,
        openModeName,
        devId: id,
        projectId: projectId,
        buildId: build?.id,
        buildName: build?.name,
        accessType: accessType?.id,
        accessTypeName: accessType?.name,
        gnote: undefined,
        build: undefined,
      }
      console.log('门禁提交', params, values)
      dispatchSaveOrUpdateDevice(params, actionType, () => {
        onSuccess?.({
          ...params,
          gnote: values.gnote,
        })
      })
    },
    [actionType, dispatchSaveOrUpdateDevice, id, lat, lng, onSuccess, projectId],
  )
  useEffect(() => {
    fetchOptions({ constantsType: 'device_space.open_mode' }, setOpenModes)
    fetchOptions({ constantsType: 'device_space.access_type' }, setAccessTypes)
  }, [fetchOptions])

  useEffect(() => {
    if (projectId) {
      fetchBuildingOptions({
        projectId,
      })
    }
  }, [fetchBuildingOptions, projectId])

  useEffect(() => {
    if (showModal) {
      const gnote = form.getFieldValue('gnote')
      if (typeof gnote === 'string' && gnote.includes(',')) {
        const [_lng, _lat] = gnote.split(',')
        initGnote({
          lng: +_lng,
          lat: +_lat,
        })
      }
    } else {
      setSearchAddress('')
      form.resetFields()
    }
  }, [form, initGnote, showModal])

  useEffect(() => {
    if (lng && lat) {
      form.setFieldsValue({
        gnote: `${lng},${lat}`,
      })
    }
  }, [lng, lat, form])
  return (
    <Modal
      title={title}
      className={styles.bindModal}
      open={showModal}
      zIndex={1001}
      width={740}
      onOk={() => {
        form.submit()
      }}
      onCancel={onCancel}
      centered
      confirmLoading={confirmLoading}
      // forceRender
    >
      <Form
        form={form}
        width="78%"
        style={{ margin: 'auto' }}
        layout={{ labelCol: { span: 4 }, wrapperCol: { span: 20 } }}
        onFinish={onFinish}
      >
        <Form.Item label="设备ID" name="deviceId" className="text-item">
          <span>{form?.getFieldValue('deviceId')}</span>
        </Form.Item>
        <Form.Item label="设备名称" name="deviceName" className="text-item">
          <span>{form?.getFieldValue('deviceName')}</span>
        </Form.Item>
        <Form.Item
          label="门禁类型"
          name="accessType"
          rules={[{ required: true, message: '请选择门禁类型' }]}
        >
          <Radio.Group style={{ width: '100%' }}>
            <Row>
              {accessTypes.map((item) => (
                <Col key={item.code} span={6}>
                  <Radio
                    value={JSON.stringify({
                      id: item.code,
                      name: item.name,
                    })}
                  >
                    {item.name}
                  </Radio>
                </Col>
              ))}
            </Row>
          </Radio.Group>
        </Form.Item>
        <Row>
          <Col span={12}>
            <Form.Item
              label="空间位置"
              name="build"
              labelCol={{ span: 8 }}
              wrapperCol={{ span: 16 }}
              rules={[{ required: true, message: '请选择空间位置' }]}
            >
              <Select
                dropdownStyle={{
                  zIndex: 1001,
                }}
                placeholder="请选择空间位置"
              >
                {buildingOptions.map((item) => (
                  <Select.Option
                    key={item.value}
                    value={JSON.stringify({
                      id: item.value,
                      name: item.label,
                    })}
                  >
                    {item.label}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="经纬度"
              name="gnote"
              labelCol={{ span: 8 }}
              wrapperCol={{ span: 16 }}
              rules={[{ required: true, message: '请选择经纬度' }]}
            >
              <Input readOnly placeholder="在下方地图选取经纬度" />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item label={<span style={{ opacity: 0 }}>地图</span>} colon={false}>
          <div className={styles['map-container']}>
            <Search
              className={styles.search}
              placeholder="试试搜索地址"
              onSearch={handleSearchAddress}
              value={searchAddress}
              onChange={(e) => setSearchAddress(e.target.value)}
            />
            <Map
              width="100%"
              height={292}
              onClick={handleMapClick}
              ref={amap}
              // mapStyle='"amap://styles/8998203089b7e7bfc407df95f9ca1ad0'
            >
              <Marker visiable={marker.visible} position={marker.position} />
            </Map>
          </div>
        </Form.Item>
        <Form.Item
          label="开门方式"
          name="openMode"
          rules={[{ required: true, message: '请选择开门方式' }]}
        >
          <Checkbox.Group
            style={{ width: '100%', paddingLeft: 13, paddingTop: openModes.length > 4 ? 6 : 0 }}
          >
            <Row>
              {openModes.map((item) => (
                <Col key={item.code} span={6}>
                  <Checkbox
                    value={JSON.stringify({
                      id: item.code,
                      name: item.name,
                    })}
                  >
                    {item.name}
                  </Checkbox>
                </Col>
              ))}
            </Row>
          </Checkbox.Group>
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default Bind
