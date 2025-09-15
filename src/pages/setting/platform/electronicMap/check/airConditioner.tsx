import { isJSON } from '@/utils/tool'
import { MinusOutlined, PlusOutlined } from '@ant-design/icons'
import { Modal, Text } from '@components'
import { useApi } from '@hooks'
import type { RadioChangeEvent } from 'antd'
import { Form, Button, Radio, Space, Input } from 'antd'
import debounce from 'lodash/debounce'
import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
interface IProps {
  id?: number
  eMapId?: number
  visible: boolean
  onCancel: VoidFunction
}
const AirConditionerModal: React.FC<IProps> = ({ visible, onCancel, id, eMapId }) => {
  const { t } = useTranslation('platform')
  const { usePointDataApi } = useApi('ElectronicMap')
  const { getPointDetail, pointData } = usePointDataApi()
  const {
    Device: { useDeviceDataApi, useCtrlAirConditionalApi },
  } = useApi('Buildings')
  const { tableHeader, getDevTableHeader } = useDeviceDataApi()
  const { controlAirConditional } = useCtrlAirConditionalApi()
  const [form] = Form.useForm()
  useEffect(() => {
    if (visible && id && eMapId) {
      getPointDetail({
        deviceId: id,
        eMapId,
      }).then((res) => {
        if (res) {
          form.setFieldsValue({
            deviceCode: res.deviceCode,
            position: res.position,
          })
          getDevTableHeader({
            deviceType: res.typeCode,
            productCode: res.productCode,
          })
        }
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eMapId, form, id, visible])
  const EnumMap = useMemo(() => {
    const map = new Map()
    tableHeader?.forEach((item) => {
      if (isJSON(item.keyValue)) {
        const keyValue = JSON.parse(item.keyValue)
        map.set(item.dataItemCode, {
          label: item.dataItemName,
          options: Object.keys(keyValue).map((key) => ({
            key,
            label: keyValue[key],
          })),
        })
      } else {
        map.set(item.dataItemCode, {
          label: item.dataItemName,
        })
      }
    })
    console.log(map)
    return map
  }, [tableHeader])
  const dispatch = useMemo(() => {
    return debounce(
      (params) => {
        if (pointData?.deviceId) {
          controlAirConditional.run({
            ...params,
            deviceIdList: [`${pointData.deviceId}`],
          })
        }
      },
      500,
      {
        trailing: true,
      },
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pointData?.deviceId])
  const [supplyAirTemperature, setSupplyAirTemperature] = useState(26)
  const [runStatus, setRunStatus] = useState<number>()
  const [season, setSeason] = useState<number>()
  const onChangeSeason = (e: RadioChangeEvent) => {
    setSeason(e.target.value)
    dispatch({
      runStatus,
      supplyAirTemperature,
      season: e.target.value,
    })
  }
  const onChangeRunStatus = (e: RadioChangeEvent) => {
    setRunStatus(e.target.value)
    dispatch({
      runStatus: e.target.value,
      supplyAirTemperature,
      season,
    })
  }
  const onChangeSupplyAirTemperature = (opt: string) => {
    if (opt === 'minus') {
      setSupplyAirTemperature((pre) => pre - 1)
    } else {
      setSupplyAirTemperature((pre) => pre + 1)
    }
    dispatch({
      runStatus,
      season,
      supplyAirTemperature: opt === 'minus' ? supplyAirTemperature - 1 : supplyAirTemperature + 1,
    })
  }
  useEffect(() => {
    if (!visible) {
      setRunStatus(undefined)
      setSeason(undefined)
      setSupplyAirTemperature(26)
    }
  }, [visible])
  return (
    <Modal
      title={pointData?.deviceName}
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={500}
    >
      <Form
        form={form}
        labelCol={{
          span: 6,
        }}
        wrapperCol={{
          span: 16,
        }}
      >
        <Form.Item label={t('$设备编码$')} name="deviceCode">
          <Text />
        </Form.Item>
        <Form.Item label={t('$设备位置$')} name="position">
          <Text />
        </Form.Item>
        {EnumMap.has('RunStatus') && (
          <Form.Item label={t('$开关$')}>
            <Radio.Group buttonStyle="solid" value={runStatus} onChange={onChangeRunStatus}>
              {EnumMap.get('RunStatus')?.options?.map((item: any) => (
                <Radio.Button key={item.key} value={item.key}>
                  {item.key === '1' ? t('$开机$') : t('$关机$')}
                </Radio.Button>
              ))}
            </Radio.Group>
          </Form.Item>
        )}
        {EnumMap.has('Season') && (
          <Form.Item label={t('$空调模式$')}>
            <Radio.Group buttonStyle="solid" value={season} onChange={onChangeSeason}>
              {EnumMap.get('Season')?.options?.map((item: any) => (
                <Radio.Button key={item.key} value={item.key}>
                  {item.label}
                </Radio.Button>
              ))}
            </Radio.Group>
          </Form.Item>
        )}
        <Form.Item label={t('$空调温度$')}>
          <Space>
            <Button
              icon={<MinusOutlined />}
              shape="circle"
              size="small"
              onClick={() => onChangeSupplyAirTemperature('minus')}
            />
            <Input
              value={supplyAirTemperature}
              readOnly
              style={{
                width: 100,
              }}
              suffix="℃"
            />
            <Button
              icon={<PlusOutlined />}
              shape="circle"
              size="small"
              onClick={() => onChangeSupplyAirTemperature('plus')}
            />
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AirConditionerModal
