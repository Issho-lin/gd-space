/*
 * @Author: linqibin
 * @Date: 2022-01-05 16:24:39
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-17 14:31:14
 * @Description: 开放平台-设备管理-表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import type { Key } from 'react'
import { useRef } from 'react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Modal, Form, Drawer, Back, Search, Map, Button } from '@/components'
import { Cascader, Col, Input, Row, Select } from 'antd'
import { deviceInfoFormData, METER_READING_METHOD_OPTIONS } from './const'
import { useApi, useMap } from '@/hooks'
import { DeviceStatus } from '@/assets/define/const'
import cx from 'classnames'
import { Marker } from '@uiw/react-amap-marker'
import styles from './form.module.less'
import type { FormInstanceType } from '@/components/form/type'
import type { DeviceInfoType } from '@/api/open/deviceManage'
import { useTranslation } from 'react-i18next'
export const AddForm: React.FC<{
  visible: boolean
  onCancel?: () => void
  onOk?: () => void
  form: FormInstanceType
  onFinish: (values: any) => void
  projectOptions: OptionsType[]
  confirmLoading: boolean
}> = ({ visible, onCancel, onOk, form, onFinish, projectOptions, confirmLoading }) => {
  const { t } = useTranslation('open')
  const {
    useFetchProductCategoryOptionsApi,
    useFetchProductSubCategoryOptionsApi,
    useFetchProductOptionsApi,
  } = useApi('Common')
  const { fetchProductCategoryOptions, categoryOptions } = useFetchProductCategoryOptionsApi()
  const { fetchProductSubCategoryOptions } = useFetchProductSubCategoryOptionsApi()
  const { fetchProductOptions } = useFetchProductOptionsApi()
  const { useProjectAreaList } = useApi('ProjectArea')
  const { getProjectAreaList, projectAreaOptions } = useProjectAreaList()
  const { useIoTDevice } = useApi('DeviceManage')
  const { fetchIoTDeviceList, IoTDeviceList } = useIoTDevice()
  const { useGatewayDeviceList } = useApi('Gateway')
  const { getGateWayDeviceList, gatewayDeviceList } = useGatewayDeviceList()
  const { useDeviceTypeList } = useApi('DeviceType')
  const { getDeviceTypeList, deviceTypeOptions } = useDeviceTypeList()
  const [options, setOptions] = useState<any[]>([])
  // const [addType, setAddType] = useState(1)

  const { amap, lat, lng, handleMapClick, handleSearchAddress, marker } = useMap()
  const [searchAddress, setSearchAddress] = useState('')
  const [deviceStatus, setDeviceStatus] = useState<string>()
  useEffect(() => {
    if (lng && lat) {
      form.setFieldsValue({
        gnote: `${lng},${lat}`,
      })
    }
  }, [lng, lat, form])
  const loadData = useCallback(
    async (selectedOptions) => {
      const targetOption = selectedOptions[selectedOptions.length - 1]
      console.log(targetOption)
      targetOption.loading = true
      let res: any = []
      if (targetOption.level === 1) {
        const data = await fetchProductSubCategoryOptions({
          productCategoryId: targetOption.value,
        })
        res = data?.map((item) => ({
          ...item,
          isLeaf: false,
          level: 2,
        }))
      } else if (targetOption.level === 2) {
        res = await fetchProductOptions({
          subCategoryId: targetOption.value,
          status: 1,
        })
      }
      targetOption.loading = false
      if (res?.length) {
        targetOption.children = res
      } else {
        targetOption.isLeaf = true
        targetOption.disabled = true
      }
      setOptions((pre) => [...pre])
    },
    [fetchProductOptions, fetchProductSubCategoryOptions],
  )
  const [projectCode, setProjectCode] = useState<string>()
  const [productId, setProductId] = useState<number>()
  const [productKey, setProductKey] = useState<string>()
  const handleFinish = useCallback(
    (values) => {
      const deviceName =
        IoTDeviceList.find((item) => item.value === values.deviceId)?.label ?? values.deviceName
      const areaName = projectAreaOptions.find((item) => item.value === values.areaCode)?.label
      const typeName = deviceTypeOptions.find((item) => item.value === values.typeCode)?.label
      onFinish?.({
        ...values,
        projectId: values.project?.value,
        projectName: values.project?.label,
        projectCode: projectCode,
        project: undefined,
        buildingId: values.building?.value,
        buildingName: values.building?.label,
        building: undefined,
        floorId: values.floor?.value,
        floorName: values.floor?.label,
        floor: undefined,
        longitude: lng,
        latitude: lat,
        gnote: undefined,
        deviceName,
        deviceStatus,
        parentDid: values.parentDid,
        areaName,
        typeName,
        meterMethod: values.meterMethod,
      })
    },
    [
      IoTDeviceList,
      deviceStatus,
      deviceTypeOptions,
      lat,
      lng,
      onFinish,
      projectAreaOptions,
      projectCode,
    ],
  )
  useEffect(() => {
    fetchProductCategoryOptions()
  }, [fetchProductCategoryOptions])
  useEffect(() => {
    setOptions(
      categoryOptions.map((item) => ({
        ...item,
        isLeaf: false,
        level: 1,
      })),
    )
  }, [categoryOptions])
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  const { useFetchFloorTreeApi } = useApi('Common')
  const { buildingTree, buildingOptions, fetchFloorTreeOptions } = useFetchFloorTreeApi()
  const [selProject, setSelProject] = useState()
  const [selBuild, setSelBuild] = useState()
  const [areaCode, setAreaCode] = useState<string>()
  const [subCategoryId, setSubCategoryId] = useState<string>()

  useEffect(() => {
    if (selProject && areaCode) {
      fetchFloorTreeOptions({
        projectId: selProject,
        areaCode,
      })
    }
  }, [areaCode, fetchFloorTreeOptions, selProject])
  const initCascader = useCallback(async () => {
    const product = form.getFieldValue('productId')
    if (!product) {
      return
    }
    const [categoryId, subCateId] = product
    const res1 = await fetchProductSubCategoryOptions({
      productCategoryId: categoryId,
    })
    console.log(res1)
    setOptions((opt) => {
      return opt.map((item) => {
        if (item.value === categoryId) {
          return {
            ...item,
            children: res1?.map((child) => ({
              ...child,
              isLeaf: false,
              level: 2,
            })),
          }
        }
        return item
      })
    })
    const res2 = await fetchProductOptions({
      subCategoryId: subCateId,
      status: 1,
    })
    setOptions((opt) => {
      return opt.map((item) => {
        if (item.value === categoryId) {
          return {
            ...item,
            children: item.children.map((child: { value: any }) => {
              if (child.value === subCateId) {
                return {
                  ...child,
                  children: res2,
                }
              }
              return child
            }),
          }
        }
        return item
      })
    })
  }, [fetchProductOptions, fetchProductSubCategoryOptions, form])
  useEffect(() => {
    if (!visible) {
      return
    }
    const project = form.getFieldValue('project')
    const building = form.getFieldValue('building')
    const subCateId = form.getFieldValue('subCategoryId')
    if (project) {
      setSelProject(project.value)
    }
    if (building) {
      setSelBuild(building.value)
    }
    if (subCateId) {
      setSubCategoryId(subCateId)
    }
    initCascader()
  }, [form, initCascader, visible])
  const onProjectChange = useCallback(
    (value) => {
      setSelProject(value.value)
      // setProjectCode(opt.code)
      // getProjectAreaList({ projectId: value.value })
      if (form) {
        // form.setFieldsValue({ building: undefined, floor: undefined })
        form.resetFields(['building', 'floor', 'areaCode'])
      }
    },
    [form],
  )
  const onAreaChange = useCallback(
    (v) => {
      setAreaCode(v)
      form?.resetFields(['building', 'floor'])
    },
    [form],
  )
  useEffect(() => {
    if (!visible || !projectOptions.length) {
      return
    }
    const _projectCode = projectOptions.find((item) => item.value === selProject)?.code
    setProjectCode(_projectCode)
  }, [projectOptions, projectOptions.length, selProject, visible])
  useEffect(() => {
    if (selProject) {
      getProjectAreaList({
        projectId: selProject,
      })
    }
  }, [getProjectAreaList, selProject])
  const [supplierCode, setSupplierCode] = useState<string>()
  const onProductChange = (v: Key[], item: any) => {
    setProductId(v[v.length - 1] as number)
    setProductKey(item[item.length - 1].code)
    console.log(v, item)
    setSupplierCode(item[item.length - 1]?.extra?.supplierCode)
    if (v[1] !== subCategoryId) {
      setSubCategoryId(v[1] as string)
      form.resetFields(['typeCode'])
    }
  }
  const onBuildChange = useCallback(
    (value) => {
      setSelBuild(value?.value)
      if (form) {
        form.setFieldsValue({
          floor: undefined,
        })
      }
    },
    [form],
  )
  const floorOptions = useMemo(() => {
    const ary: any = []
    const buildValue: any = buildingTree.filter((item: any) => item?.buildingId === selBuild)[0]
    console.log(buildValue)
    if (buildValue?.children) {
      buildValue?.children?.map((item: { floorName: any; floorId: any }) => {
        ary.push({
          label: item.floorName,
          value: item.floorId,
        })
      })
    }
    return ary
  }, [buildingTree, selBuild])
  useEffect(() => {
    if (subCategoryId) {
      getDeviceTypeList({
        subCategoryId,
      })
    }
  }, [getDeviceTypeList, subCategoryId])
  useEffect(() => {
    if (!projectCode || !productId) {
      return
    }
    fetchIoTDeviceList({
      projectCode,
      productId,
    })
  }, [fetchIoTDeviceList, productId, projectCode])
  useEffect(() => {
    if (!projectCode || !productKey) {
      return
    }
    getGateWayDeviceList({
      projectCode,
      productKey,
    })
  }, [getGateWayDeviceList, productKey, projectCode])
  const onChangeDevice = (_: number, opt: any) => {
    console.log(opt)
    setDeviceStatus(opt?.extra?.deviceStatus)
    form.setFieldsValue({
      deviceId: opt?.value,
      deviceCode: opt?.code,
    })
  }
  const preIoTDeviceList = useRef<typeof IoTDeviceList>([])
  useEffect(() => {
    console.log('IoTDeviceList', IoTDeviceList)
    if (preIoTDeviceList.current.length === 0 && IoTDeviceList.length === 0) {
      return
    }
    preIoTDeviceList.current = IoTDeviceList
    setDeviceStatus(undefined)
    form.setFieldsValue({
      deviceName: undefined,
      deviceId: undefined,
      deviceCode: undefined,
    })
  }, [IoTDeviceList, form])

  const product = Form.useWatch('productId', form)

  const categoryId = useMemo(() => {
    return product?.[0]
  }, [product])
  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      onOk={onOk}
      width={780}
      title={t('$添加设备$')}
      confirmLoading={confirmLoading}
      centered
    >
      <Form
        form={form}
        onFinish={handleFinish}
        className={styles['add-form']}
        width={660}
        style={{
          margin: 'auto',
          paddingRight: 20,
        }}
        layout={{
          labelCol: {
            span: 8,
          },
          wrapperCol: {
            span: 16,
          },
        }}
      >
        {/* <Form.Item
          colon={false}
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 20 }}
          label={<span className={styles['split-label']}>设备信息&nbsp;&nbsp;</span>}
          style={{
            marginBottom: 12,
          }}
         >
          <Radio.Group value={addType} onChange={(e) => setAddType(e.target.value)}>
            <Radio value={1}>单个</Radio>
            <Radio value={2}>批量</Radio>
          </Radio.Group>
         </Form.Item> */}
        <Row>
          <Col span={12}>
            <Form.Item
              label={t('$所属产品$')}
              name="productId"
              // labelCol={{ span: 4 }}
              // wrapperCol={{ span: 20 }}
              rules={[
                {
                  required: true,
                  message: t('$请选择所属产品$'),
                },
              ]}
            >
              <Cascader
                options={options}
                onChange={onProductChange}
                placeholder={t('$请选择所属产品$')}
                loadData={loadData}
                allowClear={false}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label={t('$所属项目$')}
              name="project"
              rules={[
                {
                  required: true,
                  message: t('$请选择所属项目$'),
                },
              ]}
              // labelCol={{ span: 4 }}
              // wrapperCol={{ span: 20 }}
            >
              <Select
                placeholder={t('$请选择所属项目$')}
                labelInValue
                options={projectOptions}
                onChange={onProjectChange}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label={t('$所属区域$')}
              name="areaCode"
              // rules={[
              //   {
              //     required: true,
              //     message: t('$请选择所属区域$'),
              //   },
              // ]}
              // labelCol={{ span: 4 }}
              // wrapperCol={{ span: 20 }}
            >
              <Select
                placeholder={t('$请选择所属区域$')}
                options={projectAreaOptions}
                onChange={onAreaChange}
                allowClear
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label={t('$所属楼栋$')}
              name="building"
              rules={[
                {
                  required: false,
                  message: t('$请选择所属楼栋$'),
                },
              ]}
              // labelCol={{ span: 4 }}
              // wrapperCol={{ span: 20 }}
            >
              <Select
                placeholder={t('$请选择所属楼栋$')}
                labelInValue
                options={buildingOptions}
                onChange={onBuildChange}
                allowClear
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label={t('$所属楼层$')}
              name="floor"
              rules={[
                {
                  required: false,
                  message: t('$请选择所属楼层$'),
                },
              ]}
              // labelCol={{ span: 4 }}
              // wrapperCol={{ span: 20 }}
            >
              <Select
                placeholder={t('$请选择所属楼层$')}
                labelInValue
                options={floorOptions}
                allowClear
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label={t('$设备名称$')}
              name="deviceName"
              rules={[
                {
                  required: true,
                },
              ]}
            >
              {!!IoTDeviceList?.length ? (
                <Select
                  placeholder={t('$请选择设备名称$')}
                  options={IoTDeviceList}
                  onChange={onChangeDevice}
                />
              ) : (
                <Input placeholder={t('$请输入设备名称$')} />
              )}
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label={t('$设备类型$')}
              name="typeCode"
              rules={[
                {
                  required: true,
                  message: t('$请选择设备类型$'),
                },
              ]}
            >
              <Select placeholder={t('$请选择设备类型$')} options={deviceTypeOptions} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label={t('$设备ID$')}
              name="deviceId"
              rules={[
                {
                  required: true,
                },
              ]}
            >
              <Input placeholder={t('$请输入设备ID$')} disabled={!!IoTDeviceList?.length} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label={t('$IoT设备ID$')}
              name="deviceCode"
              rules={[
                {
                  required: false,
                },
              ]}
            >
              <Input placeholder={t('$请输入IoT设备ID$')} disabled={!!IoTDeviceList?.length} />
            </Form.Item>
          </Col>
          {supplierCode === 'GEMDALE_SPACE_TECH_IOT' && (
            <Col span={12}>
              <Form.Item label={t('$网关设备$')} name="parentDid">
                <Select placeholder={t('$请选择网关设备$')} options={gatewayDeviceList} />
              </Form.Item>
            </Col>
          )}
          {categoryId === 'energy_consu' && (
            <Col span={12}>
              <Form.Item
                label={t('$抄表方式$')}
                name="meterMethod"
                rules={[
                  {
                    required: true,
                    message: t('$请选择抄表方式$'),
                  },
                ]}
              >
                <Select
                  placeholder={t('$请选择抄表方式$')}
                  options={METER_READING_METHOD_OPTIONS}
                  allowClear
                />
              </Form.Item>
            </Col>
          )}
          <Col span={12}>
            <Form.Item
              label={t('$设备位置$')}
              name="position"
              rules={[
                {
                  required: true,
                },
              ]}
            >
              <Input placeholder={t('$请输入设备位置$')} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label={t('$3d点位位置$')} name="point3d">
              <Input placeholder={t('$请输入3d点位位置$')} />
            </Form.Item>
          </Col>
          <Col span={supplierCode !== 'GEMDALE_SPACE_TECH_IOT' ? 12 : 24}>
            <Form.Item
              label={t('$经纬度$')}
              name="gnote"
              labelCol={{
                span: supplierCode !== 'GEMDALE_SPACE_TECH_IOT' ? 8 : 4,
              }}
              wrapperCol={{
                span: supplierCode !== 'GEMDALE_SPACE_TECH_IOT' ? 16 : 20,
              }}
            >
              <Input readOnly placeholder={t('$在下方地图选取经纬度$')} />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              label={
                <span
                  style={{
                    opacity: 0,
                  }}
                >
                  {t('$地图$')}
                </span>
              }
              colon={false}
              labelCol={{
                span: 4,
              }}
              wrapperCol={{
                span: 20,
              }}
            >
              <div className={styles['map-container']}>
                <Search
                  className={styles.search}
                  placeholder={t('$试试搜索地址$')}
                  onSearch={handleSearchAddress}
                  value={searchAddress}
                  onChange={(e) => setSearchAddress(e.target.value)}
                />
                <Map width="100%" height={292} onClick={handleMapClick} ref={amap}>
                  <Marker visiable={marker.visible} position={marker.position} />
                </Map>
              </div>
            </Form.Item>
          </Col>
        </Row>

        {/* {addType === 2 && (
          <Form.Item
            label="设备ID"
            name="deviceIds"
            style={{ marginBottom: 0 }}
            labelCol={{ span: 4 }}
            wrapperCol={{ span: 20 }}
            rules={[{ required: true }]}
          >
            <Input.TextArea
              style={{ marginBottom: 8 }}
              rows={6}
              placeholder="请输入设备ID，以“;”分隔"
            />
            <span>已添加{form.getFieldValue('deviceIds')?.split(';')?.length || 0}个设备</span>
          </Form.Item>
         )} */}
      </Form>
    </Modal>
  )
}
export const DetailForm: React.FC<{
  visible: boolean
  onClose?: () => void
  form: FormInstanceType
  onFinish: (values: any) => void
  isEdit: boolean
  setIsEdit: React.Dispatch<React.SetStateAction<boolean>>
  id?: number
  deviceName?: string
  status?: number
  deviceInfo?: DeviceInfoType[]
  confirmLoading: boolean
  categoryId?: string
}> = ({
  visible,
  onClose,
  form,
  onFinish,
  isEdit,
  setIsEdit,
  deviceInfo,
  deviceName,
  status,
  confirmLoading,
  categoryId,
}) => {
  const { t } = useTranslation('open')
  const { useFetchFloorTreeApi } = useApi('Common')
  const { buildingTree, buildingOptions, fetchFloorTreeOptions } = useFetchFloorTreeApi()
  const { useProjectAreaList } = useApi('ProjectArea')
  const { getProjectAreaList, projectAreaOptions } = useProjectAreaList()
  const { useDeviceTypeList } = useApi('DeviceType')
  const { getDeviceTypeList, deviceTypeOptions } = useDeviceTypeList()
  const [selProject, setSelProject] = useState()
  const [selBuild, setSelBuild] = useState()
  const [selSubCategoryId, setSelSubCategoryId] = useState()
  const [areaCode, setAreaCode] = useState<string>()
  const { amap, lat, lng, handleMapClick, handleSearchAddress, initGnote, marker } = useMap()
  const [searchAddress, setSearchAddress] = useState('')
  useEffect(() => {
    if (visible) {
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
    }
  }, [form, initGnote, visible])
  useEffect(() => {
    if (lng && lat) {
      form.setFieldsValue({
        gnote: `${lng},${lat}`,
      })
    }
  }, [lng, lat, form])
  const floorOptions = useMemo(() => {
    const ary: any = []
    const buildValue: any = buildingTree.filter((item: any) => item?.buildingId === selBuild)[0]
    console.log(buildValue)
    if (buildValue?.children) {
      buildValue?.children?.map((item: { floorName: any; floorId: any }) => {
        ary.push({
          label: item.floorName,
          value: item.floorId,
        })
      })
    }
    return ary
  }, [buildingTree, selBuild])
  const formData = useMemo(() => {
    const editHiddenFields = [
      'buildingName',
      'floorName',
      'areaName',
      'typeName',
      'meterMethodName',
    ]
    const textHiddenFields = ['buildingId', 'floorId', 'areaCode', 'typeCode', 'meterMethod']
    if (isEdit) {
      const cannotEditFields = [
        'projectName',
        'productName',
        'deviceId',
        // 'deviceName',
        'deviceCode',
        'categoryAndSubCategoryName',
      ]
      const selectTypeFields = ['buildingId', 'floorId', 'areaCode', 'typeCode', 'meterMethod']
      const requiredFields = ['position', 'typeCode', 'deviceName', 'meterMethod']
      const optionsMap = {
        buildingId: buildingOptions,
        floorId: floorOptions,
        areaCode: projectAreaOptions,
        typeCode: deviceTypeOptions,
        meterMethod: METER_READING_METHOD_OPTIONS,
      }
      const data = deviceInfoFormData.map((item) => ({
        ...item,
        field: selectTypeFields.includes(item.name)
          ? 'SELECT'
          : cannotEditFields.includes(item.name)
          ? 'TEXT'
          : 'INPUT',
        rules: [
          {
            required: requiredFields.includes(item.name),
          },
        ],
        options: optionsMap[item.name] ?? null,
        itemColStyle: {
          display: editHiddenFields.includes(item.name) ? 'none' : 'block',
        },
      }))
      if (categoryId !== 'energy_consu') {
        return data.filter((item) => !item.name.includes('meterMethod'))
      }
      return data
    } else {
      const data = deviceInfoFormData.map((item) => ({
        ...item,
        itemColStyle: {
          display: textHiddenFields.includes(item.name) ? 'none' : 'block',
        },
      }))
      if (categoryId !== 'energy_consu') {
        return data.filter((item) => !item.name.includes('meterMethod'))
      }
      return data
    }
  }, [buildingOptions, categoryId, deviceTypeOptions, floorOptions, isEdit, projectAreaOptions])
  const onValuesChange = useCallback(
    (name, value) => {
      if (name === 'buildingId') {
        form.setFieldsValue({
          floorId: undefined,
        })
        setSelBuild(value)
      }
      if (name === 'areaCode') {
        form.resetFields(['buildingId', 'floorId'])
        setAreaCode(value)
      }
    },
    [form],
  )
  useEffect(() => {
    if (visible) {
      setSelProject(form.getFieldValue('projectId'))
      setSelBuild(form.getFieldValue('buildingId'))
      setSelSubCategoryId(form.getFieldValue('subCategoryId'))
      setAreaCode(form.getFieldValue('areaCode'))
    }
  }, [form, visible])
  useEffect(() => {
    if (selProject) {
      getProjectAreaList({
        projectId: selProject,
      })
    }
  }, [getProjectAreaList, selProject])
  useEffect(() => {
    if (selProject && areaCode) {
      fetchFloorTreeOptions({
        projectId: selProject,
        areaCode,
      })
    }
  }, [areaCode, fetchFloorTreeOptions, selProject])
  useEffect(() => {
    if (selSubCategoryId) {
      getDeviceTypeList({
        subCategoryId: selSubCategoryId,
      })
    }
  }, [getDeviceTypeList, selSubCategoryId])
  useEffect(() => {
    if (!visible) {
      form.resetFields()
      setIsEdit(false)
    }
  }, [visible, form, setIsEdit])
  const handleFinish = useCallback(
    (values) => {
      const floorName = floorOptions.find((item: any) => item.value === values?.floorId)?.label
      const buildingName: any = buildingOptions.find(
        (item: any) => item.value === values?.buildingId,
      )?.label
      const areaName = projectAreaOptions.find((item) => item.value === values.areaCode)?.label
      const typeName = deviceTypeOptions.find((item) => item.value === values.typeCode)?.label
      const meterMethodName = METER_READING_METHOD_OPTIONS.find(
        (item) => item.value === values.meterMethod,
      )?.label
      const [longitude, latitude] = form.getFieldValue('gnote')?.split(',') ?? []
      onFinish?.({
        ...values,
        floorName,
        buildingName,
        longitude,
        latitude,
        areaName,
        typeName,
        gnote: undefined,
        categoryAndSubCategoryName: undefined,
      })
      form.setFieldsValue({
        floorName,
        buildingName,
        areaName,
        typeName,
        meterMethodName,
      })
    },
    [buildingOptions, deviceTypeOptions, floorOptions, form, onFinish, projectAreaOptions],
  )
  return (
    <Drawer
      width={740}
      open={visible}
      onClose={onClose}
      forceRender
      title={
        <div className={styles['drawer-title']}>
          <div className={styles.info}>
            {/* <span className={styles['device-name']}>{deviceName}</span> */}
            <Back text={deviceName} dir="ltr" onBack={onClose} />
            {
              <span className={cx(styles['device-status'], styles[`status_${status}`])}>
                {DeviceStatus.find((item) => item.value === status)?.label}
              </span>
            }
          </div>
          <div className={styles.tool}>
            {!isEdit ? (
              // <Icon name="edit" className={styles['editor-icon']} onClick={() => setIsEdit(true)} />
              <Button icon="edit" type="primary" onClick={() => setIsEdit(true)}>
                {t('$编辑$')}
              </Button>
            ) : (
              // <Icon
              //   name="confirm"
              //   className={styles['confirm-icon']}
              //   onClick={() => {
              //     form.submit()
              //   }}
              // />
              <Button
                icon="confirm"
                type="primary"
                onClick={() => form.submit()}
                loading={confirmLoading}
              >
                {t('$确定$')}
              </Button>
            )}
          </div>
        </div>
      }
    >
      <div className={styles.drawer}>
        <div className={styles.title}>{t('$设备信息$')}</div>
        <Form
          form={form}
          // @ts-ignore
          data={formData}
          row={{
            gutter: 24,
          }}
          col={{
            span: 12,
          }}
          labelAlign="left"
          onFinish={handleFinish}
          layout={{
            labelCol: {
              span: 8,
            },
            wrapperCol: {
              span: 16,
            },
          }}
          onChange={onValuesChange}
        />
        {isEdit && (
          <Row>
            <Col span={24}>
              <Form.Item
                label={
                  <span
                    style={{
                      opacity: 0,
                    }}
                  >
                    {t('$地图$')}
                  </span>
                }
                colon={false}
                labelCol={{
                  span: 3,
                }}
                wrapperCol={{
                  span: 21,
                }}
              >
                <div className={styles['map-container']}>
                  <Search
                    className={styles.search}
                    placeholder={t('$试试搜索地址$')}
                    onSearch={handleSearchAddress}
                    value={searchAddress}
                    onChange={(e) => setSearchAddress(e.target.value)}
                  />
                  <Map
                    width="100%"
                    height={292}
                    onClick={handleMapClick}
                    // markers={markers}
                    ref={amap}
                    // mapStyle='"amap://styles/8998203089b7e7bfc407df95f9ca1ad0'
                  >
                    <Marker visiable={marker.visible} position={marker.position} />
                  </Map>
                </div>
              </Form.Item>
            </Col>
          </Row>
        )}
        {!!deviceInfo?.length && (
          <>
            <div className={styles.title}>{t('$设备数据$')}</div>
            <ul className={styles.list}>
              {deviceInfo?.map((item, index) => (
                // eslint-disable-next-line react/no-array-index-key
                <li key={index} className={styles.item}>
                  <span className={styles.label}>{item.dataName}</span>
                  <span className={styles.value}>{item.dataVal}</span>
                  <span className={styles.time}>{item.dataTime}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </Drawer>
  )
}
