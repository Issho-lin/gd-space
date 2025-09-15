import { Form, Select } from '@/components'
import { Cascader, Col, Row, Input } from 'antd'
import type { DataType } from '../const'
import { AlarmTriggerType, AlarmTriggerTypeOpt, getConditionSymbolOptions } from '../const'
import { useEffect, useMemo, useState } from 'react'
import { useApi } from '@/hooks'
import type { ResIotProduct } from '@/api/operate/alarmRule'
import SpecsItem from './SpecsItem'

interface IProps {
  projectId?: number
  productList: OptionsType<ResIotProduct>[]
  value?: any
  onChange?: (v: any) => void
  visible: boolean
}

const Rule: React.FC<IProps> = ({ productList, projectId, value, onChange }) => {
  const { useDeviceTypeListByProduct } = useApi('DeviceType')
  const { getDeviceTypeListByProduct, deviceTypeOpts } = useDeviceTypeListByProduct()

  const { useIoTDeviceApi } = useApi('AlarmRule')
  const { deviceList, getIotDeviceList } = useIoTDeviceApi()

  const { useThingModelApi } = useApi('Scene')
  const { fetchThingModel, properties, events } = useThingModelApi()

  //   // 告警触发类型
  //   const [alarmTriggerType, setAlarmTriggerType] = useState<`${AlarmTriggerType}`>()
  // 对比策略
  const [operator, setOperator] = useState<string>()
  const [dataType, setDataType] = useState<DataType>()
  const [limitProps, setLimitProps] = useState<any>()

  // const [deviceType, setDeviceType] = useState<string>()

  const ConditionSymbolOpts = useMemo(() => {
    return getConditionSymbolOptions(dataType)
  }, [dataType])

  const onChangeAlarmName = (e: any) => {
    onChange?.({
      ...value,
      alarmName: e.target.value,
    })
  }

  const onChangeTriggerType = (v: `${AlarmTriggerType}`) => {
    // setAlarmTriggerType(v)
    onChange?.({
      alarmName: value?.alarmName,
      alarmTriggerType: v,
      productKey: value?.productKey,
      productName: value?.productName,
      deviceNumber: value?.deviceNumber,
      did: value?.did,
      deviceName: value?.deviceName,
    })
  }

  const onChangeProduct = (v: number, opt: any) => {
    onChange?.({
      alarmName: value?.alarmName,
      alarmTriggerType: value?.alarmTriggerType,
      productKey: v,
      productName: opt.label,
    })
  }

  const onChangeDeviceType = (v: string, opt: any) => {
    if (!opt) {
      onChange?.({ ...value, typeCode: v, typeName: v })
      return
    }
    // setDeviceType(v)
    onChange?.({
      ...value,
      typeCode: v,
      typeName: opt?.label,
      deviceNumber: undefined,
      did: undefined,
      deviceName: undefined,
    })
  }

  const propertyList = useMemo(() => {
    return properties.map((item) => ({
      label: item.name,
      value: item.identifier,
      extra: item,
    }))
  }, [properties])
  const cascaderEventList = useMemo(() => {
    return events.map((item) => ({
      label: item.eventName,
      value: item.identifier,
      extra: item,
      children: item?.outputData?.map((o) => ({
        label: o.name,
        value: o.identifier,
        extra: o,
      })),
    }))
  }, [events])

  useEffect(() => {
    if (!value?.productKey) {
      return
    }
    const productId = productList.find((item) => item.value === value.productKey)?.code
    if (!productId) {
      return
    }
    getDeviceTypeListByProduct({ productId })
  }, [getDeviceTypeListByProduct, productList, value?.productKey])

  useEffect(() => {
    if (!projectId || !value?.productKey) {
      return
    }
    const productId = productList.find((item) => item.value === value.productKey)?.code
    if (!productId) {
      return
    }
    getIotDeviceList({
      productId: productId as any,
      projectId,
      typeCode: value?.typeCode,
    })
  }, [getIotDeviceList, productList, projectId, value?.productKey, value?.typeCode])

  useEffect(() => {
    if (!value?.productKey) {
      return
    }
    const productCode = productList.find((item) => item.value === value.productKey)?.value

    if (!productCode) {
      return
    }
    fetchThingModel({ productCode })
  }, [fetchThingModel, productList, value?.productKey])

  useEffect(() => {
    if (!value?.propertyIdentifier) {
      return
    }
    const opt = propertyList.find((item) => item.value === value?.propertyIdentifier)
    if (!opt) return
    const { extra } = opt
    console.log(extra)
    if (!extra) {
      return
    }
    setDataType(extra.dataType?.toUpperCase() as DataType)
  }, [propertyList, value?.propertyIdentifier])

  useEffect(() => {
    if (!value?.propertyIdentifier) {
      return
    }
    if (value?.alarmTriggerType === AlarmTriggerType.PROPERTY_TRIGGER) {
      const opt = propertyList.find((item) => item.value === value?.propertyIdentifier)
      if (!opt) return
      const { extra } = opt
      if (!extra) {
        return
      }
      setDataType(extra.dataType?.toUpperCase() as DataType)
    }
    if (value?.alarmTriggerType === AlarmTriggerType.EVENT_TRIGGER) {
      const keys = value?.propertyIdentifier?.split(',')
      console.log(cascaderEventList, keys)
      let dataTree: any = cascaderEventList
      let extra: any = null
      keys.forEach((key: string) => {
        const target = dataTree.find((item: any) => item.value === key)
        if (target) {
          extra = target?.extra
          dataTree = target?.children ?? []
        }
      })
      if (!extra) {
        return
      }
      setDataType(extra.dataType?.toUpperCase() as DataType)
    }
  }, [propertyList, value?.propertyIdentifier, value?.alarmTriggerType, cascaderEventList])

  const onChangeDevice = (v: number, opt: any) => {
    onChange?.({
      ...value,
      did: v,
      deviceNumber: opt?.code,
      deviceName: opt?.label,
    })
  }

  const onChangeProperty = (v: string, opt: any) => {
    onChange?.({
      ...value,
      propertyIdentifier: v,
      identifierName: opt.label,
      operator: undefined,
      value: undefined,
      valueName: undefined,
    })
    setOperator(undefined)
    const { extra } = opt
    console.log(extra)
    if (!extra) {
      return
    }
    setDataType(extra.dataType?.toUpperCase())
    if (Array.isArray(extra.dataSpecsList)) {
      setLimitProps(extra.dataSpecsList)
    } else if (!Array.isArray(extra.dataSpecs)) {
      setLimitProps(extra.dataSpecs)
    }
  }

  // 选择事件
  const onChangeEvent = (v: string[], opt: any) => {
    // setIdentifierName(opt.map((item) => item.label).join('/'))
    // form.setFieldsValue({
    //   operator: undefined,
    //   value: undefined,
    // })
    console.log(v, opt)
    onChange?.({
      ...value,
      propertyIdentifier: v.join(','),
      identifierName: opt.map((item: any) => item.label).join('/'),
      operator: undefined,
      value: undefined,
      valueName: undefined,
    })
    console.log(opt)
    setOperator(undefined)
    const curItem = opt[opt.length - 1]
    const { extra } = curItem as any
    if (!extra) {
      return
    }
    setDataType(extra.dataType?.toUpperCase())
    if (Array.isArray(extra.dataSpecsList)) {
      setLimitProps(extra.dataSpecsList)
    } else if (!Array.isArray(extra.dataSpecs)) {
      setLimitProps(extra.dataSpecs)
    }
  }

  const onChangeOperator = (v: string) => {
    setOperator(v)
    onChange?.({
      ...value,
      operator: v,
      value: undefined,
      valueName: undefined,
    })
  }

  const onValueChange = (v: string, opt: any) => {
    console.log(opt)
    onChange?.({
      ...value,
      value: v,
      valueName: opt ? opt.name : v,
    })
  }

  // useEffect(() => {
  //   if (!visible) {
  //     setDeviceType(undefined)
  //   }
  // }, [visible])

  return (
    <>
      <Form.Item noStyle shouldUpdate={(prev, cur) => prev.alarmStrategy !== cur.alarmStrategy}>
        {({ getFieldValue }) => {
          const val = getFieldValue('alarmStrategy')
          return (
            <Form.Item label="规则名称" required={val === 'OR'}>
              <Input
                autoComplete="off"
                value={value?.alarmName}
                placeholder={'请输入告警规则名称'}
                allowClear
                onChange={onChangeAlarmName}
              />
            </Form.Item>
          )
        }}
      </Form.Item>
      <Form.Item
        // {...rest}
        // key={ukey}
        // name={[name, 'alarmTriggerType']}
        label="触发方式"
        required
        // rules={[{ required: true }]}
      >
        <Select
          value={value?.alarmTriggerType}
          options={AlarmTriggerTypeOpt}
          onChange={onChangeTriggerType}
          placeholder="请输入触发方式"
        />
      </Form.Item>
      <Row gutter={12}>
        <Col span={24}>
          <Form.Item
            // {...rest}
            // key={ukey}
            // name={[name, 'productKey']}
            label={
              <>
                产品&nbsp;&nbsp;&nbsp;&nbsp;
                <span style={{ color: 'red' }}>未选择设备时，默认当前产品下全部设备</span>
              </>
            }
            required
            // rules={[{ required: true }]}
          >
            <Select
              placeholder="请选择产品"
              value={value?.productKey}
              options={productList}
              onChange={onChangeProduct}
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            // {...rest}
            // key={ukey}
            // name={[name, 'did']}
            label="设备类型"
            // required
            // rules={[{ required: true }]}
          >
            <Select
              placeholder="请选择设备类型"
              options={deviceTypeOpts}
              onChange={onChangeDeviceType}
              value={value?.typeCode}
              allowClear
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            // {...rest}
            // key={ukey}
            // name={[name, 'did']}
            label="设备"
            // required
            // rules={[{ required: true }]}
          >
            <Select
              placeholder="请选择设备"
              value={value?.did}
              options={deviceList}
              onChange={onChangeDevice}
              allowClear
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>
        </Col>
      </Row>
      {value?.alarmTriggerType === AlarmTriggerType.PROPERTY_TRIGGER && (
        <>
          <Form.Item
            label="属性"
            required
            // name="propertyIdentifier"
            // rules={[{ required: true, message: '请选择属性' }]}
          >
            <Select
              options={propertyList}
              onChange={onChangeProperty as any}
              allowClear={false}
              placeholder="请选择属性"
              value={value?.propertyIdentifier}
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>
          <Form.Item
            label="对比策略"
            required
            // name="operator"
            // rules={[{ required: true, message: '请选择对比策略' }]}
          >
            <Select
              options={ConditionSymbolOpts}
              placeholder="请选择对比策略"
              onChange={onChangeOperator}
              value={value?.operator}
            />
          </Form.Item>
          <Form.Item label="对比值" required>
            <SpecsItem
              value={value?.value}
              dataType={dataType}
              limitProps={limitProps}
              operator={operator}
              onChange={onValueChange}
            />
          </Form.Item>
        </>
      )}
      {value?.alarmTriggerType === AlarmTriggerType.EVENT_TRIGGER && (
        <>
          <Form.Item
            label="事件出参"
            required
            // name="eventIdentifier"
            // rules={[{ required: true, message: '请选择事件' }]}
          >
            <Cascader
              options={cascaderEventList}
              onChange={onChangeEvent as any}
              placeholder="事件名称/事件出参"
              allowClear={false}
              value={value?.propertyIdentifier?.split(',')}
            />
          </Form.Item>
          <Form.Item
            label="对比策略"
            required
            // name="operator"
            // rules={[{ required: true, message: '请选择对比策略' }]}
          >
            <Select
              options={ConditionSymbolOpts}
              placeholder="请选择对比策略"
              onChange={onChangeOperator}
              value={value?.operator}
            />
          </Form.Item>
          <Form.Item label="对比值" required>
            <SpecsItem
              value={value?.value}
              dataType={dataType}
              limitProps={limitProps}
              operator={operator}
              onChange={onValueChange}
            />
          </Form.Item>
        </>
      )}
    </>
  )
}
export default Rule
