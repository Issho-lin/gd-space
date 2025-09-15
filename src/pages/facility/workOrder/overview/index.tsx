/*
 * @Author: linqibin
 * @Date: 2025-03-31 14:10:06
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-22 17:00:23
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import { Button, ButtonSeries, Select, SubTitle } from '@components'
import { Col, DatePicker, Divider, Form, Row } from 'antd'
import StatisCard from './statis'
import { useProjectStore } from '@store/projects'
import styles from './index.module.less'
import Rate from './rate'
import Type from './type'
import DeviceType from './deviceType'
import { useEffect, useReducer, useState } from 'react'
import { useApi } from '@hooks'
import dayjs from 'dayjs'

// const finishedData = [
//   {
//     name: '已完成（期限内）',
//     value: 40,
//     itemStyle: { color: '#71A8FD', borderRadius: 20 },
//   },
//   {
//     name: '已完成（逾期）    ',
//     value: 60,
//     itemStyle: { color: '#f6f6f6' },
//   },
// ]

// const unFinishedData = [
//   {
//     name: '未完成（期限内）',
//     value: 40,
//     itemStyle: { color: '#EE683B', borderRadius: 20 },
//   },
//   {
//     name: '未完成（逾期）    ',
//     value: 60,
//     itemStyle: { color: '#f6f6f6' },
//   },
// ]

const WorkOrderOverview: React.FC = () => {
  const projectList = useProjectStore((state) => state.projectList)
  const [projectId, setProjectId] = useState<number>()

  const [form] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(
    () => {
      const { time, ...rst } = form.getFieldsValue()

      if (!time) {
        return { ...rst }
      }
      const [startTime, endTime] = time.map((item: any) => dayjs(item).format('YYYY-MM-DD'))
      return {
        startTime,
        endTime,
        ...rst,
      }
    },
    {
      startTime: dayjs().subtract(6, 'day').format('YYYY-MM-DD'),
      endTime: dayjs().format('YYYY-MM-DD'),
    },
  )

  const {
    WorkOrderOverview: { useWorkOrderOverview },
  } = useApi('Facility')
  const {
    getAssetDeviceTypeCount,
    assetDeviceTypeCount,
    getWorkOrderTypeCount,
    workOrderTypeCount,
    getWorkOrderCount,
    statisData,
    finishedData,
    unFinishedData,
  } = useWorkOrderOverview()

  useEffect(() => {
    if (projectList.length > 0) {
      form.setFieldValue('projectId', projectList[0].value)
      getQueryParams()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectList])

  useEffect(() => {
    if (queryParams.projectId) {
      getAssetDeviceTypeCount({
        projectId: queryParams.projectId,
        // startDate: queryParams.startTime,
        // endDate: queryParams.endTime,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryParams])

  useEffect(() => {
    if (queryParams.projectId) {
      getWorkOrderTypeCount({ ...queryParams })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryParams])

  useEffect(() => {
    if (queryParams.projectId) {
      getWorkOrderCount({ ...queryParams })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryParams])

  const onSearch = () => {
    getQueryParams()
  }

  const onReset = () => {
    form.setFieldsValue({
      projectId: projectList[0].value,
      time: [dayjs().subtract(6, 'day'), dayjs()],
    })
    getQueryParams()
  }

  useEffect(() => {
    console.log(workOrderTypeCount, finishedData)
  }, [finishedData, workOrderTypeCount])

  return (
    <Main>
      <Row>
        <Form layout="inline" form={form}>
          <Form.Item name="projectId">
            <Select
              options={projectList}
              value={projectId}
              onChange={setProjectId}
              maxTagTextLength={10}
              style={{ width: 280 }}
              allowClear={false}
              optionFilterProp="label"
              showSearch
            />
          </Form.Item>
          <Form.Item name="time" initialValue={[dayjs().subtract(6, 'day'), dayjs()]}>
            <DatePicker.RangePicker style={{ width: 320 }} showTime={false} />
          </Form.Item>
        </Form>
        <ButtonSeries>
          <Button type="primary" onClick={onSearch}>
            搜索
          </Button>
          <Button onClick={onReset}>重置</Button>
        </ButtonSeries>
      </Row>
      <Divider type="horizontal" />
      <StatisCard data={statisData} />
      <div className={styles.charts}>
        {/* <Row style={{ height: '100%' }}> */}
        <Row className={styles.charts_top}>
          <Col span={12}>
            <SubTitle>已完成统计</SubTitle>
            <Rate data={finishedData} title="已完成数" />
          </Col>
          <Col span={12}>
            <SubTitle>未完成统计</SubTitle>
            <Rate data={unFinishedData} title="未完成数" />
          </Col>
        </Row>
        <Row className={styles.charts_bottom}>
          <Col span={12}>
            <SubTitle>设备分类统计</SubTitle>
            <DeviceType data={assetDeviceTypeCount} />
          </Col>
          <Col span={12}>
            <SubTitle>工单类型统计</SubTitle>
            <Type data={workOrderTypeCount} />
          </Col>
        </Row>
      </div>
    </Main>
  )
}
export default WorkOrderOverview
