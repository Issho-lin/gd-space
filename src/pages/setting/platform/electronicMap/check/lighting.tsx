import { Modal, Text } from '@components'
import { useApi } from '@hooks'
import { Form, Switch } from 'antd'
import { useCallback, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
interface IProps {
  id?: number
  eMapId?: number
  visible: boolean
  onCancel: VoidFunction
}
const LightingModal: React.FC<IProps> = ({ visible, onCancel, id, eMapId }) => {
  const { t } = useTranslation('platform')
  const { usePointDataApi } = useApi('ElectronicMap')
  const { getPointDetail, pointData } = usePointDataApi()
  const [form] = Form.useForm()
  const getData = useCallback(() => {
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
        }
      })
    }
  }, [eMapId, form, getPointDetail, id, visible])
  useEffect(() => {
    getData()
  }, [getData])
  const {
    Lighting: { useLightLoopApi },
  } = useApi('Integration')
  const { dispatchLightSwitch, switchLoading } = useLightLoopApi()
  const onSwitch = (v: boolean) => {
    if (!pointData) {
      return
    }
    dispatchLightSwitch(
      {
        loopId: pointData.id,
        status: +v,
      },
      getData,
    )
  }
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
        <Form.Item label={t('$开关$')}>
          <Switch value={pointData?.runStatus !== 0} loading={switchLoading} onChange={onSwitch} />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default LightingModal
