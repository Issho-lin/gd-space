import { Form, Modal, Text } from '@/components'
import { useApi } from '@/hooks'
import { Col, Row } from 'antd'
import { useEffect } from 'react'
import cx from 'classnames'
import styles from './detail.module.less'
import { DeviceStatus } from '@/assets/define/const'
import { useTranslation } from 'react-i18next'
interface IProps {
  visible?: boolean
  onCancel?: VoidFunction
  id?: number
  eMapId?: number
}
const DeviceDetail: React.FC<IProps> = ({ visible, onCancel, id, eMapId }) => {
  const { t } = useTranslation('platform')
  const { useDeviceManageApi } = useApi('DeviceManage')
  const { fetchDeviceInfo, deviceInfo } = useDeviceManageApi()
  const { usePointDataApi } = useApi('ElectronicMap')
  const { getPointDetail, pointData } = usePointDataApi()
  useEffect(() => {
    if (visible && id) {
      fetchDeviceInfo({
        id,
      })
    }
  }, [fetchDeviceInfo, id, visible])
  const [form] = Form.useForm()
  useEffect(() => {
    if (visible && id && eMapId) {
      getPointDetail({
        deviceId: id,
        eMapId,
      }).then((res) => {
        if (res) {
          form.setFieldsValue({
            ...res,
            gnote: !res.longitude ? undefined : `${res.longitude},${res.latitude}`,
            categoryAndSubCategoryName: res.categoryName + '/' + res.subCategoryName,
          })
        }
      })
    }
  }, [eMapId, form, getPointDetail, id, visible])
  return (
    <Modal
      title={
        <div className={styles.modal_title}>
          <span>{pointData?.deviceName}</span>
          <span
            className={cx(styles['device-status'], styles[`status_${pointData?.deviceStatus}`])}
          >
            {DeviceStatus.find((item) => item.value === pointData?.deviceStatus)?.label}
          </span>
        </div>
      }
      width={880}
      open={visible}
      onCancel={onCancel}
      footer={null}
    >
      <div className={styles.title}>{t('$设备信息$')}</div>
      <Form
        form={form}
        layout={{
          labelCol: {
            span: 6,
          },
          wrapperCol: {
            span: 15,
          },
        }}
        labelAlign="left"
        style={{
          paddingLeft: 40,
          paddingRight: 40,
        }}
      >
        <Row>
          <Col span={12}>
            <Form.Item label={t('$所属项目$')} name="projectName">
              <Text />
            </Form.Item>
            <Form.Item label={t('$产品类型$')} name="categoryAndSubCategoryName">
              <Text />
            </Form.Item>
            <Form.Item label={t('$设备类型$')} name="typeName">
              <Text />
            </Form.Item>
            <Form.Item label={t('$所属楼层$')} name="floorName">
              <Text />
            </Form.Item>
            <Form.Item label={t('$设备ID$')} name="deviceId">
              <Text />
            </Form.Item>
            <Form.Item label={t('$设备位置$')} name="position">
              <Text />
            </Form.Item>
            <Form.Item label={t('$经纬度$')} name="gnote">
              <Text />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label={t('$所属区域$')} name="areaName">
              <Text />
            </Form.Item>
            <Form.Item label={t('$所属产品$')} name="productName">
              <Text />
            </Form.Item>
            <Form.Item label={t('$所属楼栋$')} name="buildingName">
              <Text />
            </Form.Item>
            <Form.Item label={t('$设备名称$')} name="deviceName">
              <Text />
            </Form.Item>
            <Form.Item label={t('$IoT设备ID$')} name="deviceCode">
              <Text />
            </Form.Item>
            <Form.Item label={t('$3D点位位置$')} name="point3d">
              <Text />
            </Form.Item>
            <Form.Item label={t('$设备注册时间$')} name="pointCreateTime">
              <Text />
            </Form.Item>
          </Col>
        </Row>
      </Form>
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
    </Modal>
  )
}
export default DeviceDetail
