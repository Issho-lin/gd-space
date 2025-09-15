import { Modal, Text } from '@components'
import { useApi } from '@hooks'
import { Form, Button } from 'antd'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
interface IProps {
  id?: number
  eMapId?: number
  visible: boolean
  onCancel: VoidFunction
}
const DoorModal: React.FC<IProps> = ({ visible, onCancel, id, eMapId }) => {
  const { t } = useTranslation('platform')
  const { usePointDataApi } = useApi('ElectronicMap')
  const { getPointDetail, pointData } = usePointDataApi()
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
        }
      })
    }
  }, [eMapId, form, getPointDetail, id, visible])
  const { useAccessDeviceApi } = useApi('AccessDevice')
  const { remoteOpenAccess } = useAccessDeviceApi()
  const onSwitch = (openModel: number) => {
    if (!pointData) {
      return
    }
    remoteOpenAccess({
      deviceId: pointData.deviceId,
      openModel,
    })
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
          <Button type="primary" size="small" onClick={() => onSwitch(1)}>
            {t('$开$')}
          </Button>
        </Form.Item>
        <Form.Item label={t('$常开模式$')}>
          <Button type="primary" size="small" onClick={() => onSwitch(3)}>
            {t('$常开$')}
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default DoorModal
