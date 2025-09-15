/*
 * @Author: linqibin
 * @Date: 2024-07-05 15:56:19
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-17 11:19:43
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/detail'
import { CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons'
import { Button, ButtonSeries, Drawer, Empty, NewTitle, Table } from '@components'
import { useApi, useColumn, useLocation } from '@hooks'
import { Badge, DatePicker, Form, Space, Timeline, Typography } from 'antd'
import styles from './log.module.less'
import { useEffect, useReducer, useState } from 'react'
import dayjs from 'dayjs'

const Log: React.FC = () => {
  const { useEnergySceneLogApi } = useApi('EnergyException')
  const {
    getEnergySceneRunLogPages,
    pageData,
    pageTotal,
    pageLoading,
    getEnergySceneRunLogInfo,
    logInfo,
  } = useEnergySceneLogApi()

  const [form] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    const { time } = form.getFieldsValue()
    const [triggerStartTime, triggerEndTime] =
      time?.map((item) => dayjs(item).format('YYYY-MM-DD HH:mm:ss')) ?? []
    return { triggerStartTime, triggerEndTime } as any
  }, {})

  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })

  const { query } = useLocation<{ projectId: number; sceneId: number }>()

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  const onReset = () => {
    form.resetFields()
    onSearch()
  }

  useEffect(() => {
    getEnergySceneRunLogPages({
      ...page,
      ...query,
      ...queryParams,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, query, queryParams])

  const [showDetail, setShowDetail] = useState(false)

  const [columns] = useColumn({
    _columns: [
      {
        key: 'triggerTime',
        title: '触发时间',
        render: (v: string) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
      },
      {
        key: 'executeResult',
        title: '执行结果',
        render: (v: string) => <Badge status={v.includes('成功') ? 'success' : 'error'} text={v} />,
      },
    ],
    actions: ['detail'],
    width: 120,
    admin: true,
    fixed: 'right',
    onClick: (type: string, record: (typeof pageData)[0]) => {
      if (type === 'detail') {
        setShowDetail(true)
        getEnergySceneRunLogInfo({ logId: record.id })
      }
    },
  })
  return (
    <Main title="用电诊断场景">
      <NewTitle>
        <Form form={form} layout="inline">
          <Form.Item name="time">
            <DatePicker.RangePicker style={{ width: 420 }} showTime />
          </Form.Item>
        </Form>
        <ButtonSeries>
          <Button type="primary" onClick={onSearch}>
            搜索
          </Button>
          <Button onClick={onReset}>重置</Button>
        </ButtonSeries>
      </NewTitle>
      <Table
        order
        rowKey="id"
        columns={columns}
        dataSource={pageData}
        loading={pageLoading}
        total={pageTotal}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
      />
      <Drawer
        title="执行日志详情"
        open={showDetail}
        onClose={() => setShowDetail(false)}
        width={600}
      >
        <div className={styles['time-line']}>
          {logInfo.length > 0 ? (
            <Timeline>
              {logInfo.map((item) => (
                <Timeline.Item
                  key={item.id}
                  color={item.executeResult.includes('成功') ? 'green' : 'red'}
                  dot={
                    item.executeResult.includes('成功') ? (
                      <CheckCircleOutlined />
                    ) : (
                      <CloseCircleOutlined />
                    )
                  }
                >
                  <Space direction="vertical">
                    <div className={styles.title}>
                      <span className={styles.label}>{item.executeTitle}</span>
                      {/* <span className={styles.success}>{item.executeResult}</span> */}
                      <Typography.Text
                        style={{ margin: '0 20px' }}
                        type={item.executeResult.includes('成功') ? 'success' : 'danger'}
                      >
                        {item.executeResult}
                      </Typography.Text>
                      <span className={styles.time}>
                        {dayjs(item.executeTime).format('YYYY-MM-DD HH:mm:ss')}
                      </span>
                    </div>
                    <div>{item.executeContent}</div>
                  </Space>
                </Timeline.Item>
              ))}
            </Timeline>
          ) : (
            <Empty style={{ paddingTop: 100 }} />
          )}
        </div>
      </Drawer>
    </Main>
  )
}
export default Log
