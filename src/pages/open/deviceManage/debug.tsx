/*
 * @Author: linqibin
 * @Date: 2022-01-05 17:14:10
 * @LastEditors: liuyue
 * @LastEditTime: 2024-03-04 11:36:50
 * @Description: 开放平台-设备管理-详情
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import { Button, Icon, Message } from '@/components'
import { Select, Form, Row, Col, Input, Table } from 'antd'
import { useApi, useLocation } from '@/hooks'
import styles from './debug.module.less'
import { JsonFormat } from '@/utils/format'
import { requestLogColumns } from './const'
import { useParams } from 'react-router-dom'
import Main from '@/layouts/main'
// import type { IRouteComponentProps } from 'umi'
import { useTranslation } from 'react-i18next'
const DeviceDebug: React.FC<{
  showBack?: boolean
}> = ({ showBack = true }) => {
  const { t } = useTranslation('open')
  const params = useParams<{
    id: string
  }>()
  const location = useLocation()
  const { useFetchProductOptionsApi } = useApi('Common')
  const { useFetchDeviceByProductApi, useDispatchDebugDeviceApi } = useApi('DeviceManage')
  const { useProductFunctionAPi } = useApi('ProductManage')
  const { fetchProductOptions, productOptions } = useFetchProductOptionsApi()
  const { fetchDeviceByProductId, deviceList } = useFetchDeviceByProductApi()
  const { fetchFunctionByProductId, functionList } = useProductFunctionAPi()
  const { dispatchDebugDevice, requestLog, setRequestLog, loading } = useDispatchDebugDeviceApi()
  const [funcMsg, setFuncMsg] = useState<string>('')
  const [funcSsid, setFuncSsid] = useState<string>('')
  const [form] = Form.useForm()
  const handleDebug = useCallback(() => {
    const values = form.getFieldsValue()
    if (!values.productId) {
      Message.warning(t('$请选择产品$'))
      return
    }
    if (!values.deviceId) {
      Message.warning(t('$请选择设备$'))
      return
    }
    if (!funcMsg) {
      Message.warning(t('$请选择设备功能获取请求报文$'))
      return
    }
    dispatchDebugDevice({
      ...values,
      deviceFunc: undefined,
      funcMsg,
      funcSsid,
    })
  }, [dispatchDebugDevice, form, funcMsg, funcSsid])
  const handleReset = useCallback(() => {
    setFuncMsg('')
    form.setFieldsValue({
      deviceFunc: undefined,
    })
  }, [form])
  const handleSelectProduct = useCallback(
    (id: number) => {
      if (id) {
        form.setFieldsValue({
          productId: id,
          deviceId: undefined,
          deviceFunc: undefined,
        })
        setFuncMsg('')
        setFuncSsid('')
        fetchDeviceByProductId({
          productId: id,
        })
        fetchFunctionByProductId.run({
          productId: id,
        })
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [fetchDeviceByProductId, form],
  )
  useEffect(() => {
    fetchProductOptions({})
  }, [fetchProductOptions])
  useEffect(() => {
    const { deviceId } = location.query
    if (deviceId) {
      form.setFieldsValue({
        deviceId,
      })
    }
  }, [form, location.query])
  useEffect(() => {
    const { id: productId } = params
    if (productId) {
      form.setFieldsValue({
        productId: +productId,
      })
      fetchFunctionByProductId.run({
        productId: +productId,
      })
      fetchDeviceByProductId({
        productId: +productId,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchDeviceByProductId, form, params])
  return (
    <Main>
      <div className={styles['device-debug']}>
        {showBack && (
          <h3 className={styles.title}>
            <span className={styles.icon}>
              <Icon
                name="back"
                color="#F46143"
                onClick={() => {
                  history.back()
                }}
              />
            </span>
            {t('$返回设备管理$')}
          </h3>
        )}
        <Form form={form}>
          <Form.Item
            label={
              <span
                style={{
                  fontSize: 16,
                }}
              >
                {t('$调试设备$')}
              </span>
            }
          >
            <Form.Item noStyle name="productId">
              <Select
                placeholder={t('$产品名称$')}
                style={{
                  width: 220,
                  marginRight: 8,
                }}
                onChange={handleSelectProduct}
              >
                {productOptions.map((item) => (
                  <Select.Option key={item.value} value={item.value}>
                    {item.label}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
            <Form.Item noStyle name="deviceId">
              <Select
                placeholder={t('$设备名称$')}
                style={{
                  width: 220,
                  marginRight: 32,
                }}
              >
                {deviceList.map((item) => (
                  <Select.Option key={item.deviceId} value={item.deviceId}>
                    {item.deviceName}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
            <Form.Item noStyle name="deviceFunc">
              <Select
                placeholder={t('$设备功能$')}
                style={{
                  width: 220,
                }}
                onChange={(_e, option: any) => {
                  setFuncMsg(JsonFormat(option?.data))
                  setFuncSsid(option?.ssid)
                }}
              >
                {functionList.map((item) => (
                  <Select.Option
                    key={item.id}
                    data={item.dataDef}
                    ssid={item.funcSsid}
                    value={item.id}
                  >
                    {item.funcName}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Form.Item>
        </Form>
        <Row gutter={32}>
          <Col span={8}>
            <h3 className={styles.name}>{t('$请求报文$')}</h3>
            <div className={styles['request-area']}>
              <Input.TextArea
                style={{
                  height: 514,
                }}
                value={funcMsg}
                onChange={({ target }) => setFuncMsg(target.value)}
              />
              <div className={styles['button-group']}>
                <Button type="primary" onClick={handleDebug} loading={loading}>
                  {t('$发送指令$')}
                </Button>
                <Button onClick={handleReset}>{t('$重置内容$')}</Button>
              </div>
            </div>
          </Col>
          <Col span={16}>
            <h3 className={styles.name}>{t('$请求日志$')}</h3>
            <div className={styles['response-area']}>
              <div className={styles.bar}>
                <Table columns={requestLogColumns} dataSource={[]} bordered={false} />
              </div>
              {/* <Input.TextArea style={{ height: 460 }} readOnly /> */}
              <div className={styles['table-body']}>
                <Table
                  columns={requestLogColumns}
                  dataSource={requestLog}
                  bordered={false}
                  showHeader={false}
                  pagination={false}
                  loading={loading}
                />
              </div>
              <div className={styles['button-group']}>
                <Button>{t('$刷新$')}</Button>
                <Button
                  onClick={() => {
                    setRequestLog([])
                  }}
                >
                  {t('$清屏$')}
                </Button>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </Main>
  )
}
export default DeviceDebug
