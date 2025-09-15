/*
 * @Author: linqibin
 * @Date: 2023-04-11 09:03:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 10:07:50
 * @Description: 运行日志详情
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import MainWithCard from '@/layouts/withCard'
import { Back, ButtonSeries, Form, Icon, PreviewImg, SubTitle, Text } from '@/components'
import { Button, Col, Input, Row } from 'antd'
import styles from './detail.module.less'
import { useApi } from '@/hooks'
import Uploader from './upload'

const Detail: React.FC = () => {
  const { useWorkOrderApi } = useApi('Work')
  const { workOrderDetail, fetchWorkOrderDetail, handleWorkOrder } = useWorkOrderApi()
  const [imagePath] = useState('')
  const { id } = useParams<{ id: string }>()

  const { isDetail } = useParams<{ isDetail: string }>()
  const navigate = useNavigate()

  const isHandlePage = useMemo(() => {
    return isDetail === 'false'
  }, [isDetail])

  useEffect(() => {
    if (!id) return
    fetchWorkOrderDetail({ id: id })
  }, [fetchWorkOrderDetail, id])

  const [form] = Form.useForm()

  const [isHandle, setIsHandle] = useState(false)

  useEffect(() => {
    setIsHandle(!!workOrderDetail?.workOrderStatus)
  }, [id, workOrderDetail?.workOrderStatus])

  useEffect(() => {
    form.setFieldsValue({
      workOrderNumber: workOrderDetail?.workOrderNumber || '--',
      createTime: workOrderDetail?.createTime || '--',
      workOrderStatusName: workOrderDetail?.workOrderStatusName || '--',
      handlerName: workOrderDetail?.handlerName || '--',
      creatorName: workOrderDetail?.creatorName || '--',

      workOrderTypeName: workOrderDetail?.workOrderTypeName || '--',
      workOrderSourceName: workOrderDetail?.workOrderSourceName || '--',
      projectAddress: workOrderDetail?.projectAddress || '--',
      workOrderContent: workOrderDetail?.workOrderContent || '--',
      picUrl: workOrderDetail?.picUrl || '--',

      deviceName: workOrderDetail?.productDeviceDTO?.deviceName || '--',
      position: workOrderDetail?.productDeviceDTO?.position || '--',
      alarmTime: workOrderDetail?.warningInfoDTO?.alarmTime || '--',

      handleContent: workOrderDetail?.handleContent,
      handlePic: workOrderDetail?.handlePic,
    })
  }, [form, workOrderDetail])

  const handleFinish = useCallback(() => {
    form.validateFields().then((values) => {
      if (!id) return
      handleWorkOrder(
        {
          id: id,
          handleContent: values.handleContent,
          handlePic: values.handlePic || [],
        },
        () => {
          navigate('/operate/workPool')
        },
      )
    })
  }, [form, handleWorkOrder, id, navigate])

  const validator = (_rule: any, values: string[]) => {
    console.log(values, '---')
    if (!values?.length) {
      return Promise.reject(new Error('请上传处理图片'))
    }
    return Promise.resolve()
  }

  return (
    <MainWithCard
      style={{ overflowY: 'hidden' }}
      noGap
      card={
        <div className={styles.tool}>
          <Back text={!isHandlePage ? '返回' : '工单处理'} dir="rtl" />
        </div>
      }
    >
      {isHandlePage && !isHandle && (
        <div className={styles.bottom}>
          <ButtonSeries>
            <Button
              onClick={() => {
                navigate(-1)
              }}
            >
              取消
            </Button>
            <Button type="primary" onClick={form.submit}>
              确定
            </Button>
          </ButtonSeries>
        </div>
      )}
      <div className={styles.content}>
        <Form form={form} onFinish={handleFinish}>
          <SubTitle style={{ marginTop: 12 }}>工单详情</SubTitle>
          <section className={styles.section}>
            <Row>
              <Col span={8}>
                <Form.Item label="工单号" name="workOrderNumber">
                  <Text className={styles.text} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="发起时间" name="createTime">
                  <Text className={styles.text} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="状态" name="workOrderStatusName">
                  <Text className={styles.text} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="处理人" name="handlerName">
                  <Text className={styles.text} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="工单发起人" name="creatorName">
                  <Text className={styles.text} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="工单类型" name="workOrderTypeName">
                  <Text className={styles.text} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="工单来源" name="workOrderSourceName">
                  <Text className={styles.text} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="项目地址" name="projectAddress">
                  <Text className={styles.text} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="工单内容" name="workOrderContent">
                  <Text className={styles.text} />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label="现场照片" name="picUrl">
                  <Text className={styles.text} />

                  {workOrderDetail?.picUrl instanceof Array &&
                    workOrderDetail?.picUrl?.map((msg: any, i: any) => {
                      return (
                        // eslint-disable-next-line react/no-array-index-key
                        <div className={styles.msg} key={i}>
                          {!!msg ? (
                            <PreviewImg src={msg} width={107} height={77} />
                          ) : (
                            <Icon name="pic" color="#D3E9FB" size={20} />
                          )}
                        </div>
                      )
                    })}
                </Form.Item>
              </Col>
            </Row>
          </section>
          <SubTitle>关联设备</SubTitle>
          <section className={styles.section}>
            <Row>
              <Col span={8}>
                <Form.Item label="设备名称" name="deviceName">
                  <Text className={styles.text} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="设备位置" name="position">
                  <Text className={styles.text} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="告警时间" name="alarmTime">
                  <Text className={styles.text} />
                </Form.Item>
              </Col>
            </Row>
          </section>
          <SubTitle style={{ marginBottom: 22 }}>工单处理</SubTitle>
          {!isHandlePage || (isHandlePage && isHandle) ? (
            <Row>
              <Col span={24}>
                <Form.Item label="处理反馈" name="handleContent">
                  <Text className={styles.text} />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label="处理图片" name="handlePic">
                  <Text className={styles.text} />

                  {workOrderDetail?.handlePic instanceof Array &&
                    workOrderDetail?.handlePic?.map((msg: any, i: any) => {
                      return (
                        // eslint-disable-next-line react/no-array-index-key
                        <div className={styles.msg} key={i}>
                          {!!msg ? (
                            <PreviewImg src={msg} width={107} height={77} />
                          ) : (
                            <Icon name="pic" color="#D3E9FB" size={20} />
                          )}
                        </div>
                      )
                    })}
                </Form.Item>
              </Col>
            </Row>
          ) : (
            <Row>
              <Col span={24}>
                <Form.Item name="handleContent" label="处理反馈" rules={[{ required: true }]}>
                  <Input.TextArea rows={4} placeholder="请输入消息说明" />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label="处理图片" name="handlePic" rules={[{ validator }]} required>
                  <Uploader imagePath={imagePath} maxCount={3} />
                </Form.Item>
              </Col>
            </Row>
          )}
        </Form>
      </div>
    </MainWithCard>
  )
}

export default Detail
