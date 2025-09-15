/*
 * @Author: linqibin
 * @Date: 2022-06-20 09:29:58
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-05 17:08:22
 * @Description: 下发密码
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Modal, Form, Button } from '@/components'
import { useApi } from '@/hooks'
import { Input, Typography } from 'antd'
import { useCallback, useEffect, useMemo } from 'react'
import styles from './password.module.less'

const { Paragraph } = Typography

type PropsType = {
  visible: boolean
  onCancel?: () => void
  productId?: number
  projectId?: number
  deviceId?: string
  deviceName?: string
  id?: number
  password?: string
}

const Password: React.FC<PropsType> = ({
  visible,
  onCancel,
  deviceName,
  password,
  productId,
  projectId,
  id,
  deviceId
}) => {
  const { useAccessDevicePwdApi } = useApi('AccessDevice')
  const { dispatchDevicePwd, dispatchResetAccessPwd, loading, resetLoading } = useAccessDevicePwdApi()

  const [form] = Form.useForm()

  const footer = useMemo(() => {
    return !!password ? { footer: null } : {}
  }, [password])

  const onFinish = useCallback(
    (values) => {
      if (!productId || !projectId || !id || !deviceId) {
        return
      }
      dispatchDevicePwd(
        {
          id,
          productId,
          projectId,
          deviceId,
          ...values,
        },
        onCancel,
      )
    },
    [deviceId, dispatchDevicePwd, id, onCancel, productId, projectId],
  )

  const onResetPwd = useCallback(() => {
    if (!productId || !projectId || !id || !deviceId) {
      return
    }
    dispatchResetAccessPwd(
      {
        id,
        productId,
        projectId,
        deviceId,
      },
      onCancel,
    )
  }, [deviceId, dispatchResetAccessPwd, id, onCancel, productId, projectId])

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  useEffect(() => {
    console.log(deviceName)
  }, [deviceName])

  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      onOk={() => {
        form.submit()
      }}
      title="密码下发"
      // width={400}
      okText="下发"
      confirmLoading={loading}
      {...footer}
    >
      {!!password ? (
        <>
          <div className={styles.content}>
            <span className={styles.label}>{deviceName}密码：</span>
            <span className={styles.value}>
              <Paragraph copyable={{ tooltips: false }}>{password}</Paragraph>
            </span>
          </div>
          <div className={styles.button}>
            <Button type="primary" onClick={onResetPwd} loading={resetLoading}>
              重置密码
            </Button>
          </div>
        </>
      ) : (
        <div className={styles.content}>
          <Form form={form} onFinish={onFinish} className={styles['password-form']}>
            <Form.Item
              name="fixPassword"
              label="密码"
              rules={[{ required: true }, { pattern: /^\d{4}$/, message: '请输入4位数字' }]}
            >
              <Input placeholder="请输入密码" style={{ width: 220 }} />
            </Form.Item>
          </Form>
        </div>
      )}
    </Modal>
  )
}
export default Password
