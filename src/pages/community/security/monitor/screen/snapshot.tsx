/*
 * @Author: linqibin
 * @Date: 2022-04-02 10:36:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-16 09:02:22
 * @Description: 分屏监控-抓图上报
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect } from 'react'
import { Modal, PreviewImg, Form, Select, TdWithCopy } from '@/components'
import { Col, Row, Input } from 'antd'
import { DetailData } from './const'
import { useApi } from '@/hooks'
import styles from './snapshot.module.less'
import type { FormInstanceType } from '@/components/form/type'
import { compressor } from '@/utils/file'

export type DeviceDataType = {
  deviceName: string
  deviceId: string
  spaceName: string
}
type PropsType = {
  // id?: string
  visible: boolean
  onCancel?: () => void
  url: string
  deviceData?: DeviceDataType
  form: FormInstanceType
  devId?: number
  projectName?: string
  eventTime?: string
  eventImage?: File
  onSuccess?: () => void
  getContainer?: () => HTMLElement
}

const Snapshot: React.FC<PropsType> = ({
  visible,
  onCancel,
  url,
  deviceData,
  form,
  devId,
  projectName,
  eventTime,
  eventImage,
  onSuccess,
  getContainer,
  // id,
}) => {
  const { useFetchConstantsApi } = useApi('Common')
  const { fetchConstants, constants: eventTypes } = useFetchConstantsApi()
  const { useMonitorEventApi } = useApi('SecurityMonitor')
  const { dispatchAddVideoSecurityEvent } = useMonitorEventApi()

  const handleFinish = useCallback(
    async (values) => {
      const data = {
        ...values,
        eventTime,
        devId,
      }
      if (!eventImage) {
        return
      }

      const file = await compressor(eventImage, 0.5)

      dispatchAddVideoSecurityEvent(
        {
          eventImage: file,
          eventData: JSON.stringify(data),
        },
        onSuccess,
      )
    },
    [devId, dispatchAddVideoSecurityEvent, eventImage, eventTime, onSuccess],
  )

  useEffect(() => {
    fetchConstants({ constantsType: 'video_security_event.event_type' })
  }, [fetchConstants])

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  return (
    <Modal
      visible={visible}
      width={660}
      title="抓图上报"
      onOk={() => form.submit()}
      onCancel={onCancel}
      // zIndex={100000}
      getContainer={getContainer}
      className="snapshot-modal"
    >
      <div className={styles['img-container']}>
        <div className={styles['big-img']}>
          <PreviewImg
            src={url}
            width={460}
            height={260}
            mask={false}
            zoom={true}
            // zIndex={100001}
            // getContainer={getContainer}
          />
        </div>
      </div>
      <Form
        form={form}
        style={{
          width: 470,
          margin: 'auto',
        }}
        layout={{
          labelCol: { span: 8 },
          wrapperCol: { span: 16 },
        }}
        className={styles.form}
        onFinish={handleFinish}
      >
        <Row>
          {DetailData.map((item) => (
            <Col key={item.key} span={12}>
              <Form.Item className="gd-form-text-item" name={item.key} label={item.label}>
                <div className="text-over-ellipsis">
                  <TdWithCopy>
                    {item.key === 'projectName' ? projectName : deviceData?.[item.key]}
                  </TdWithCopy>
                </div>
              </Form.Item>
            </Col>
          ))}
          <Col span={24}>
            <Form.Item
              label="事件类型"
              name="eventType"
              labelCol={{ span: 3.5 }}
              wrapperCol={{ span: 20.5 }}
              rules={[{ required: true, message: '请选择事件类型' }]}
            >
              <Select
                placeholder="请选择事件类型"
                allowClear
                // // @ts-ignore
                // getPopupContainer={() =>
                //   document.querySelector(`#${id}-container .snapshot-modal .ant-modal-content`) ||
                //   document.body
                // }
                // dropdownStyle={{ zIndex: 100009 }}
              >
                {eventTypes.map((item) => (
                  <Select.Option key={item.id} value={item.code}>
                    {item.name}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              label="事件描述"
              name="eventDesc"
              labelCol={{ span: 3.5 }}
              wrapperCol={{ span: 20.5 }}
              rules={[{ required: true, message: '请输入事件描述' }]}
            >
              <Input.TextArea rows={4} placeholder="请输入事件描述" />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  )
}
export default Snapshot
