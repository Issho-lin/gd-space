/*
 * @Author: linqibin
 * @Date: 2022-04-19 16:39:34
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 14:30:03
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import {
  Button,
  Drawer,
  Form,
  FuncButton,
  Icon,
  Loading,
  PreviewImg,
  Select,
  TdWithCopy,
} from '@/components'
import cx from 'classnames'
import { useApi } from '@/hooks'
import Trace from '../monitor/screen/trace'
import { Input } from 'antd'
import { HandleOptions } from './const'
// import { useModel } from 'umi'
import styles from './detail.module.less'
import { useUserStore } from '@store/user'

type PropsType = {
  visible: boolean
  onClose?: () => void
  id?: number
  onHandleSuccess?: () => void
}

const SecurityEventDetail: React.FC<PropsType> = ({ visible, onClose, id, onHandleSuccess }) => {
  const { useEventApi } = useApi('SecurityEvent')
  const { fetchEventDetail, eventDetail, dispatchHandleEvent, detailLoading, handleLoading } = useEventApi()

  const userInfo = useUserStore(state => state.userInfo)

  const [form] = Form.useForm()

  const [showTrace, setShowTrace] = useState(false)
  const [isHandle, setIsHandle] = useState(false)
  const [isDisable, setIsDisable] = useState(false)

  const onConfirm = useCallback(() => {
    // setIsHandle(false)
    form.submit()
  }, [form])

  const onHandle = useCallback(() => {
    setIsHandle(true)
    if (!eventDetail) {
      return
    }
    const { eventStatus } = eventDetail
    setIsDisable(!eventStatus)
    form.setFieldsValue({
      eventStatus: eventStatus,
    })
  }, [eventDetail, form])

  const onFinish = useCallback(
    (v) => {
      if (!id) {
        return
      }
      dispatchHandleEvent(
        {
          id,
          ...v,
        },
        () => {
          setIsHandle(false)
          fetchEventDetail({ id })
          onHandleSuccess?.()
        },
      )
    },
    [dispatchHandleEvent, fetchEventDetail, id, onHandleSuccess],
  )

  useEffect(() => {
    if (!id) {
      return
    }
    fetchEventDetail({ id })
  }, [fetchEventDetail, id])

  useEffect(() => {
    if (!visible) {
      form.resetFields()
      setIsHandle(false)
    }
  }, [form, visible])

  const handleChange = useCallback(
    (value) => {
      setIsDisable(!value)

      if (!value) {
        form.setFieldsValue({ eventStatus: value, handleDesc: '' })
      }
    },
    [form],
  )

  return (
    <>
      <Drawer open={visible} title="安防事件详情" width={750} onClose={onClose}>
        <div className={styles.content}>
          <div className={styles.basic}>
            <div className={styles['basic-item']}>
              <label>事件名称：</label>
              <span className={styles['event-name']}>{eventDetail?.eventTypeName}</span>
            </div>
            <div className={styles['basic-item']}>
              <label>项目名称：</label>
              {/* <span>{eventDetail?.projectName}</span> */}
              <span className="text-over-ellipsis">
                <TdWithCopy>{eventDetail?.projectName}</TdWithCopy>
              </span>
            </div>
          </div>
          <h3 className={styles.title}>事件片段</h3>
          <div className={styles['event-info']}>
            <div className={styles.left}>
              {/* <img src={eventDetail?.videoImage} alt="" /> */}
              {!!eventDetail?.videoImage ? (
                <PreviewImg
                  src={eventDetail.videoImage}
                  width={430}
                  height={286}
                  mask={false}
                  zoom={true}
                />
              ) : (
                <Icon name="pic" color="#cdced4" size={60} />
              )}
            </div>
            <div className={styles.right}>
              <div className={styles['event-item']}>
                <label>事件设备：</label>
                <div className={styles['event-item-val']}>{eventDetail?.deviceName}</div>
              </div>
              <div className={styles['event-item']}>
                <label>事件描述：</label>
                <div className={styles['event-item-val']}>
                  <TdWithCopy>{eventDetail?.eventDesc}</TdWithCopy>
                </div>
              </div>
              <div className={styles['event-item']}>
                <label>事件时间：</label>
                <div className={styles['event-item-val']}>{eventDetail?.eventTime}</div>
              </div>
              <div className={styles['event-link']}>
                <a onClick={() => setShowTrace(true)}>事件追溯</a>
              </div>
            </div>
          </div>
          <Form form={form} onFinish={onFinish} className={styles['handle-info']}>
            <div className={styles['handle-info-item']}>
              <span className={styles.label}>状态：</span>
              {isHandle ? (
                <Form.Item
                  name="eventStatus"
                  initialValue={1}
                  rules={[{ required: true, message: '' }]}
                >
                  <Select style={{ width: 334 }} options={HandleOptions} onChange={handleChange} />
                </Form.Item>
              ) : eventDetail?.eventStatus === 1 ? (
                <span className={cx(styles.value, styles.finished)}>
                  <Icon name="success" size={18} color="#2EA63F" />
                  已处理
                </span>
              ) : (
                <span className={cx(styles.value, styles.agenda)}>待处理</span>
              )}
            </div>
            <div className={styles['handle-info-item']} style={{ alignItems: 'flex-start' }}>
              <span className={styles.label}>处理描述：</span>
              {isHandle ? (
                <Form.Item name="handleDesc" noStyle>
                  <Input.TextArea style={{ height: 98, width: 580 }} disabled={isDisable} />
                </Form.Item>
              ) : (
                <span className={styles.value}>{eventDetail?.handleDesc}</span>
              )}
            </div>
            <div className={styles['handle-info-item']}>
              <span className={styles.label}>处理人：</span>
              <span className={styles.value}>
                {isHandle ? userInfo?.realName : eventDetail?.handleUserName}
              </span>
            </div>
          </Form>
          {eventDetail?.eventStatus !== 1 && (
            <FuncButton
              code={['handle']}
              render={{
                handle: (
                  <div className={styles.button}>
                    {isHandle ? (
                      <Button type="primary" onClick={onConfirm} loading={handleLoading}>
                        确定
                      </Button>
                    ) : (
                      <Button type="primary" onClick={onHandle}>
                        处理事件
                      </Button>
                    )}
                  </div>
                ),
              }}
            />
          )}
        </div>
        <Loading show={detailLoading}/>
      </Drawer>
      {!!eventDetail && (
        <Trace
          visible={showTrace}
          onCancel={() => setShowTrace(false)}
          devId={eventDetail.devId}
          deviceName={eventDetail.deviceName}
          time={eventDetail.eventTime}
        />
      )}
    </>
  )
}
export default SecurityEventDetail
