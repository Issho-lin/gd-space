/*
 * @Author: linqibin
 * @Date: 2023-04-11 09:03:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-22 10:02:04
 * @Description: 运行日志详情
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import MainWithCard from '@/layouts/withCard'
import { Back, Descriptions, Form, Loading, SubTitle, Table, Text } from '@/components'
import { Col, Row } from 'antd'
import cx from 'classnames'
import VideoPlayer from '@/pages/integration/release/media/video'
import { devColumns, msgColumns } from './const'
import styles from './detail.module.less'
import { useApi } from '@/hooks'

const Detail: React.FC = () => {
  const { useRunLogApi } = useApi('Running')
  const { fetchRunLogDetail, runLogDetail, detLoading } = useRunLogApi()

  const { id } = useParams<{ id: string }>()

  const [form] = Form.useForm()

  useEffect(() => {
    if (!id) return
    fetchRunLogDetail({ logId: id })
  }, [fetchRunLogDetail, id])

  useEffect(() => {
    let triggerResult = ''
    runLogDetail?.runTriggerLogList?.forEach((item: any) => {
      triggerResult = triggerResult
        ? item?.triggerResult
          ? triggerResult + ';' + item?.triggerResult
          : triggerResult
        : item?.triggerResult
    })

    let limitResult = ''
    runLogDetail?.runLimitLogList?.forEach((item: any) => {
      limitResult = limitResult
        ? item?.limitResult
          ? limitResult + ';' + item?.limitResult
          : limitResult
        : item?.limitResult
    })

    form.setFieldsValue({
      name: runLogDetail?.sceneName,
      id: runLogDetail?.sceneId,
      time: runLogDetail?.triggerTime,
      executeResult: runLogDetail?.executeResult,
      triggerResult: triggerResult,
      limitResult: limitResult,
    })
  }, [form, runLogDetail])

  // 视频弹窗显示标识
  const [showVideo, setShowVideo] = useState(false)

  return (
    <MainWithCard
      noGap
      card={
        <div className={styles.tool}>
          <Back text="返回" dir="rtl" />
        </div>
      }
    >
      <div className={styles.content}>
        <Form form={form} layout={{ labelCol: { span: 5 }, wrapperCol: { span: 19 } }}>
          <SubTitle style={{ marginBottom: 20 }}>基本信息</SubTitle>
          <section className={styles.section}>
            <Row>
              <Col span={12}>
                <Form.Item label="执行场景名称" name="name">
                  <Text className={styles.text} />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="执行场景ID" name="id">
                  <Text className={styles.text} />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="触发时间" name="time">
                  <Text className={styles.text} />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="执行结果" name="executeResult">
                  <Text className={styles.text} />
                </Form.Item>
              </Col>
            </Row>
          </section>
          <SubTitle style={{ marginBottom: 20 }}>触发原因</SubTitle>
          <section className={styles.section}>
            {/* <Row>
              <Col span={12}>
                <Form.Item label="触发结果" name="triggerResult">
                  <Text className={styles.text} />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="限制结果" name="limitResult">
                  <Text className={styles.text} />
                </Form.Item>
              </Col>
            </Row> */}
            <h3 className={styles.title}>触发结果</h3>
            <Descriptions style={{ marginBottom: 20 }}>
              {runLogDetail?.runTriggerLogList?.map((item: any, index: number) => (
                // eslint-disable-next-line react/no-array-index-key
                <Descriptions.Item key={index} label={`条件${index + 1}`} span={24}>
                  {item.triggerResult}
                </Descriptions.Item>
              ))}
            </Descriptions>
            <h3 className={styles.title}>限制结果</h3>
            <Descriptions style={{ marginBottom: 20 }}>
              {runLogDetail?.runLimitLogList?.map((item: any, index: number) => (
                // eslint-disable-next-line react/no-array-index-key
                <Descriptions.Item key={index} label={`条件${index + 1}`} span={24}>
                  {item.limitResult}
                </Descriptions.Item>
              ))}
            </Descriptions>
          </section>
        </Form>
        <SubTitle style={{ marginBottom: 20 }}>执行详情</SubTitle>
        <section className={cx(styles.section, styles.table)}>
          <h3 className={styles.title}>设备执行结果</h3>
          <Table
            columns={devColumns}
            dataSource={runLogDetail?.runExecuteLogList || []}
            pagination={false}
          />
        </section>
        <section className={cx(styles.section, styles.table)}>
          <h3 className={styles.title}>消息通知结果</h3>
          <Table
            columns={msgColumns}
            dataSource={runLogDetail?.runNoticeLogList || []}
            pagination={false}
          />
        </section>
      </div>
      <Loading show={detLoading}/>
      <VideoPlayer
        title="查看视频"
        visible={showVideo}
        onCancel={() => setShowVideo(false)}
        source="https://player.alicdn.com/video/editor.mp4"
      />
    </MainWithCard>
  )
}

export default Detail
