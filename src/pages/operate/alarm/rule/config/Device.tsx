import type { ResIotProduct } from '@/api/operate/alarmRule'
import { Form, Select } from '@/components'
import { useApi } from '@/hooks'
import { Col, Input, Row } from 'antd'

interface IProps {
  key: number
  rest: any
  name: number
  projectId?: number
  productList: OptionsType<ResIotProduct>[]
}

const DeviceSelect: React.FC<IProps> = ({ key, rest, name, productList, projectId }) => {
  const { useIoTDeviceApi } = useApi('AlarmRule')
  const { deviceList, getIotDeviceList } = useIoTDeviceApi()

  const onChangeProduct = (v: number, opt: any) => {
    console.log(v, opt)
    if (!projectId) {
      return
    }
    getIotDeviceList({
      productId: v,
      projectId,
    })
  }

  return (
    <Row gutter={12}>
      <Col span={12}>
        <Form.Item
          {...rest}
          key={key}
          name={[name, 'productKey']}
          label="产品"
          rules={[{ required: true }]}
        >
          <Select options={productList} onChange={onChangeProduct} />
        </Form.Item>
      </Col>
      <Col span={12}>
        <Form.Item
          {...rest}
          key={key}
          name={[name, 'did']}
          label="设备"
          rules={[{ required: true }]}
        >
          <Select options={deviceList} />
        </Form.Item>
      </Col>
      <Col span={0} style={{ display: 'none' }}>
        <Form.Item {...rest} key={key} name={[name, 'deviceNumber']} label="设备编码">
          <Input />
        </Form.Item>
      </Col>
    </Row>
  )
}

export default DeviceSelect
