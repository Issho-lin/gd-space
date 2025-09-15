/*
 * @Author: linqibin
 * @Date: 2022-01-18 17:10:09
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 16:28:36
 * @Description: 绑定
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Form, Modal, Map, Search } from '@/components'
import { Col, Input, Row } from 'antd'
import { useApi, useMap } from '@/hooks'
import styles from './bind.module.less'
import type { FormInstanceType } from '@/components/form/type'
import { useStyleStore } from '@store/style'
// import { useModel } from 'umi'

const Bind: React.FC<{
  visible: boolean
  onCancel?: () => void
  form: FormInstanceType
  title?: string
  onSuccess?: (values: any) => void
  actionType: 'edit' | 'bind'
}> = ({ visible, onCancel, form, title, onSuccess, actionType }) => {
  const { buildstyle } = useStyleStore()

  const { useBuildingDeviceApi } = useApi('BuildingDevice')
  const { dispatchBindBuildingDevice, dispatchUpdateBuildingDeviceSpace } = useBuildingDeviceApi()

  const { amap, lat, lng, handleMapClick, handleSearchAddress, initGnote } = useMap()

  const [searchAddress, setSearchAddress] = useState('')

  const markers = useMemo(() => {
    if (lng && lat) {
      return [
        {
          key: 1,
          visible: true,
          position: new AMap.LngLat(lng, lat),
        },
      ]
    }
    return []
  }, [lng, lat])

  const onFinish = useCallback(
    (values) => {
      const systemProjectId = form.getFieldValue('systemProjectId')
      const spaceProjectId = form.getFieldValue('spaceProjectId')
      const devId = form.getFieldValue('deviceId')
      const params = {
        devId,
        systemProjectId,
        longitude: `${lng}`,
        latitude: `${lat}`,
        spaceName: values.spaceName,
        gnote: undefined,
      }
      if (actionType === 'bind') {
        dispatchBindBuildingDevice(params, () => {
          onSuccess?.({
            ...params,
            gnote: values.gnote,
          })
        })
      } else if (actionType === 'edit') {
        // const spaceId = form.getFieldValue('spaceId')
        dispatchUpdateBuildingDeviceSpace(
          {
            // spaceId,
            longitude: `${lng}`,
            latitude: `${lat}`,
            spaceName: values.spaceName,
            deviceId: devId,
            projectId: spaceProjectId,
          },
          () => {
            onSuccess?.({
              ...params,
              // spaceId,
              gnote: values.gnote,
            })
          },
        )
      }
    },
    [
      actionType,
      dispatchBindBuildingDevice,
      dispatchUpdateBuildingDeviceSpace,
      form,
      lat,
      lng,
      onSuccess,
    ],
  )

  useEffect(() => {
    if (visible) {
      const gnote = form.getFieldValue('gnote')
      console.log(gnote)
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
  }, [form, initGnote, visible])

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
      visible={visible}
      zIndex={1001}
      width={740}
      onOk={() => {
        form.submit()
      }}
      onCancel={onCancel}
      centered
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
        <Row>
          <Col span={12}>
            <Form.Item
              label="空间位置"
              name="spaceName"
              labelCol={{ span: 8 }}
              wrapperCol={{ span: 16 }}
              rules={[{ required: true }]}
            >
              <Input placeholder="请输入空间位置" />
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
              onMapClick={handleMapClick}
              markers={markers}
              mapStyle={buildstyle ? 'amap://styles/19ebded51ef2249afa8f12b5f20d8da1' : ''}
              ref={amap}
            />
          </div>
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default Bind
