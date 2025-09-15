/*
 * @Author: linqibin
 * @Date: 2022-04-24 11:55:41
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-10 14:08:03
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useMemo, useEffect, useCallback, useState } from 'react'
import { Form, Modal, Map, Text } from '@/components'
import { buildConfigFormData } from './const'
import { Input, Select, Radio, Row, Col } from 'antd'
import { useApi, useMap } from '@/hooks'
import { Marker } from '@uiw/react-amap-marker'
import styles from './bind.module.less'
import type { FormInstanceType } from '@/components/form/type'
import type { ConstantsType, FetchConstantsParams } from '@/api/common'

const BindForm: React.FC<{
  onFinish: (values: any) => void
  form?: FormInstanceType
  onOk?: () => void
  onCancel?: () => void
  showModal: boolean
  title: string
  id: number
  projectId: number
  confirmLoading: boolean
}> = ({ onFinish, form, onOk, onCancel, projectId, id, showModal, title, confirmLoading }) => {
  //获取form 各项配置及接口options
  const { useFetchConstantsApi } = useApi('Common')
  const { fetchConstants } = useFetchConstantsApi() //设备分组  AND 设备场景
  // const { fetchBuildingOptions, buildingOptions } = useFetchBuildingOptionsApi()
  // const { fetchHouseOptions, houseOptions, setHouseOptions } = useFetchHouseOptionsApi()
  const [nameOptions, setNameOptions] = useState<ConstantsType[]>([])
  const [groupOptions, setGroupOptions] = useState<ConstantsType[]>([])
  const { amap, lat, lng, initGnote, marker } = useMap()
  // const [searchAddress, setSearchAddress] = useState('')
  // const [buildingId, setBuildingId] = useState(0)
  const publicOptions = useMemo(() => {
    return [
      { value: 1, label: '是' },
      { value: 0, label: '否' },
    ]
  }, [])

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

  // const onChangeBuilding = useCallback(
  //   (e) => {
  //     form?.setFieldsValue({
  //       house: undefined,
  //     })
  //     if (!e) {
  //       setBuildingId(0)
  //       setHouseOptions([])
  //       return
  //     }
  //     const { value } = e
  //     setBuildingId(value)
  //   },
  //   [form, setHouseOptions],
  // )

  const configFormData = useMemo(() => {
    return buildConfigFormData({
      groupOptions,
      nameOptions,
    })
  }, [groupOptions, nameOptions])

  const onFormFinish = useCallback(
    (values) => {
      const { devGroup, devScene } = values
      // const gnotes = values.gnote?.split(',')
      // const { building, house } = values

      const devSceneIds = devScene?.map((item: { value: number }) => item.value)
      const devSceneIdNames = devScene?.map((item: { label: string }) => item.label)

      const params = {
        ...values,
        projectId: projectId,
        devGroup: devGroup?.value,
        devGroupName: devGroup?.label,
        devScene: devSceneIds?.join(','),
        devSceneName: devSceneIdNames?.join(','),
        // longitude: gnotes[0],
        // latitude: gnotes[1],
        devId: id,
        gnote: undefined,
        // building: undefined,
        // house: undefined,
        // buildId: building?.value,
        // buildName: building?.label,
        // houseId: house?.value || null,
        // houseName: house?.label || null,
      }
      onFinish(params)
    },
    [id, onFinish, projectId],
  )
  useEffect(() => {
    if (showModal) {
      const gnote = form?.getFieldValue('gnote')
      if (typeof gnote === 'string' && gnote.includes(',')) {
        const [_lng, _lat] = gnote.split(',')
        initGnote({
          lng: +_lng,
          lat: +_lat,
        })
      } else {
        initGnote({ lat: '', lng: '' })
      }
      // const building = form?.getFieldValue('building')
      // if (!building) {
      //   return
      // }
      // const { value } = building
      // fetchHouseOptions({ buildingId: value })
    } else {
      form?.resetFields()
    }
  }, [form, initGnote, showModal])
  useEffect(() => {
    if (lng && lat) {
      form?.setFieldsValue({
        gnote: `${lng},${lat}`,
      })
    }
  }, [lng, lat, form])
  useEffect(() => {
    fetchOptions({ constantsType: 'video_device_space.dev_scene' }, setNameOptions)
    fetchOptions({ constantsType: 'video_device_space.dev_group' }, setGroupOptions)
  }, [fetchOptions])

  // useEffect(() => {
  //   if (projectId) {
  //     fetchBuildingOptions({ projectId })
  //     setHouseOptions([])
  //   }
  // }, [fetchBuildingOptions, projectId, setHouseOptions])

  // useEffect(() => {
  //   if (buildingId) {
  //     fetchHouseOptions({ buildingId })
  //   }
  // }, [buildingId, fetchHouseOptions])

  // useEffect(() => {
  //   if (!showModal) {
  //     setSearchAddress('')
  //   }
  // }, [showModal])

  return (
    <Modal
      open={showModal}
      onOk={onOk}
      onCancel={onCancel}
      title={title}
      zIndex={1001}
      width={740}
      className={styles.bindModal}
      confirmLoading={confirmLoading}
      centered
    >
      <Form
        form={form}
        width="78%"
        layout={{ labelCol: { span: 4 }, wrapperCol: { span: 20 } }}
        onFinish={onFormFinish}
        className={styles['bind-form']}
        style={{ maxHeight: 720, margin: 'auto' }}
      >
        {configFormData?.map((item) => {
          switch (item.field) {
            case 'INPUT':
              return (
                <Form.Item key={item.key} name={[item.name]} label={item.label} rules={item.rules}>
                  <Input placeholder={`请输入${item.label}`} />
                </Form.Item>
              )
            case 'SELECTONE':
              return (
                <div key={item.key}>
                  <Row>
                    <Col span={12}>
                      <Form.Item
                        key={item.key}
                        label={item.label}
                        name={item.name}
                        labelCol={{ span: 8 }}
                        wrapperCol={{ span: 16 }}
                        // rules={item.rules}
                      >
                        {/* <Input placeholder="请输入安装位置" /> */}
                        <Text />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        label="经纬度"
                        name="gnote"
                        labelCol={{ span: 8 }}
                        wrapperCol={{ span: 16 }}
                        // rules={[{ required: true, message: '请选择经纬度' }]}
                      >
                        {/* <Input readOnly placeholder="在下方地图选取经纬度" /> */}
                        <Text />
                      </Form.Item>
                    </Col>
                  </Row>
                  <Form.Item label={<span style={{ opacity: 0 }}>地图</span>} colon={false}>
                    <div className={styles['map-container']}>
                      {/* <Search
                        className={styles.search}
                        placeholder="试试搜索地址"
                        onSearch={handleSearchAddress}
                        value={searchAddress}
                        onChange={(e) => setSearchAddress(e.target.value)}
                      /> */}
                      <Map width="100%" height={280} ref={amap}>
                        <Marker visiable={marker.visible} position={marker.position} />
                      </Map>
                    </div>
                  </Form.Item>
                </div>
              )
            case 'SELECTTWO':
              return (
                <Form.Item label={item.label} name={item.name} rules={item.rules} key={item.key}>
                  <Select placeholder="请选择设备分组" labelInValue>
                    {groupOptions.map((o) => (
                      <Select.Option key={+o.code} value={+o.code}>
                        {o.name}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              )
            case 'RADIO':
              return (
                <Form.Item key={item.key} name={item.name} label={item.label} rules={item.rules}>
                  <Radio.Group style={{ width: '100%' }}>
                    <Row>
                      {publicOptions.map((el) => (
                        <Col key={el.value} span={3}>
                          <Radio value={el.value}>{el.label}</Radio>
                        </Col>
                      ))}
                    </Row>
                  </Radio.Group>
                </Form.Item>
              )
            case 'SELECTTHREE':
              return (
                <Form.Item label={item.label} name={item.name} rules={item.rules} key={item.key}>
                  <Select placeholder="请选择支持场景" mode={'multiple'} labelInValue>
                    {nameOptions.map((o) => (
                      <Select.Option key={o.code} value={o.code}>
                        {o.name}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              )
            case 'SPAN':
              return (
                <Form.Item key={item.key} name={[item.name]} label={item.label}>
                  <Text />
                </Form.Item>
              )
            case 'Build':
              return (
                <Row key={item.key}>
                  <Col span={12}>
                    <Form.Item
                      name="deviceName"
                      label="设备名称"
                      labelCol={{ span: 8 }}
                      wrapperCol={{ span: 16 }}
                    >
                      <Text />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      name="buildName"
                      label="楼栋"
                      labelCol={{ span: 8 }}
                      wrapperCol={{ span: 16 }}
                    >
                      {/* <Select
                        options={buildingOptions}
                        onChange={onChangeBuilding}
                        labelInValue
                        placeholder="请选择楼栋"
                        allowClear
                      /> */}
                      <Text />
                    </Form.Item>
                  </Col>
                  {/* <Col span={12}>
                    <Form.Item
                      name="houseName"
                      label="房屋"
                      labelCol={{ span: 8 }}
                      wrapperCol={{ span: 16 }}
                    >
                      <Select
                        options={houseOptions}
                        labelInValue
                        placeholder="请选择房屋"
                        allowClear
                      />
                    </Form.Item>
                  </Col> */}
                </Row>
              )
            default:
              break
          }
        })}
      </Form>
    </Modal>
  )
}
export default BindForm
