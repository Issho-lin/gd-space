/*
 * @Author: linqibin
 * @Date: 2024-08-16 09:39:32
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-29 15:08:29
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import { Col, DatePicker, Form, Row } from 'antd'
import ProjectSelect from '../../common/project'
import { useEffect, useReducer, useState } from 'react'
import { Button, Select, SubTitle } from '@components'
import StatisCard from './statis'
import { DATE_TYPE_OPTIONS, METER_TYPE, METER_TYPE_OPTIONS } from './const'
import Plan from './plan'
import Record from './record'
import Rate from './rate'
import Overdue from './overdue'
import styles from './index.module.less'
import Tabs from './tabs'
import dayjs from 'dayjs'
import { useApi } from '@hooks'
const MeterReadingOverview: React.FC = () => {
  const { useMeterOverviewApi } = useApi('MeterReadingOverview')
  const {
    getEnergyMeterNumber,
    meterNumberStatis,
    getReadingPlan,
    readingPlan,
    getEnergyMeterTaskRate,
    meterTaskRateList,
    getMeterReadingRecord,
    readingRecords,
    getEnergyMeterTaskOverdue,
    meterTaskOverdueData,
  } = useMeterOverviewApi()

  const [projectId, setProjectId] = useState<number>()

  const [form] = Form.useForm()
  const queryType = Form.useWatch('dateType', form)

  const [recordMeterType, setRecordMeterType] = useState(METER_TYPE.ELECTRICITY)
  const [taskMeterType, setTaskMeterType] = useState(METER_TYPE.ELECTRICITY)

  const [queryParams, getQueryParams] = useReducer(() => {
    const { dateType, date } = form.getFieldsValue()
    if (dateType === 'MONTH') {
      return { yearMonthStr: dayjs(date).format('YYYY-MM') }
    }
    if (dateType === 'YEAR') {
      return { yearStr: dayjs(date).format('YYYY') }
    }
    return {}
  }, {})

  useEffect(() => {
    if (queryType === 'MONTH' || queryType === 'YEAR') {
      form.setFieldValue('date', dayjs())
    } else {
      form.resetFields(['date'])
    }
  }, [form, queryType])

  useEffect(() => {
    if (!projectId) return
    getEnergyMeterNumber({ projectId, ...queryParams })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId, queryParams])

  useEffect(() => {
    if (!projectId) return
    getReadingPlan({ projectId, ...queryParams })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId, queryParams])

  useEffect(() => {
    if (!projectId) return
    getEnergyMeterTaskRate({ projectId, ...queryParams })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId, queryParams])

  useEffect(() => {
    if (!projectId) return
    getMeterReadingRecord({ projectId, type: recordMeterType, ...queryParams })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId, queryParams, recordMeterType])

  useEffect(() => {
    if (!projectId) return
    getEnergyMeterTaskOverdue({ projectId, type: taskMeterType, ...queryParams })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId, queryParams, taskMeterType])
  return (
    <Main>
      <Row justify="space-between" style={{ marginBottom: 26 }}>
        <ProjectSelect value={projectId} onChange={setProjectId} divider={false} />
        <Form form={form} layout="inline" style={{ height: 32 }}>
          <Form.Item name="dateType">
            <Select
              placeholder="按月/按年"
              style={{ width: 110 }}
              options={DATE_TYPE_OPTIONS}
              allowClear
            />
          </Form.Item>
          <Form.Item name="date">
            {queryType === 'YEAR' ? (
              <DatePicker.YearPicker style={{ width: 164 }} allowClear={false} />
            ) : (
              <DatePicker.MonthPicker style={{ width: 164 }} allowClear={false} />
            )}
          </Form.Item>
          <Button type="primary" icon="search" onClick={getQueryParams}>
            搜索
          </Button>
        </Form>
      </Row>
      <StatisCard data={meterNumberStatis} />
      <div className={styles.charts}>
        {/* <Row style={{ height: '100%' }}> */}
        <Row className={styles.charts_top}>
          <Col span={10}>
            <SubTitle>抄表计划</SubTitle>
            <Plan data={readingPlan?.records} total={readingPlan?.total} />
          </Col>
          <Col span={14}>
            <SubTitle>抄表任务</SubTitle>
            <Row style={{ height: 'calc(100% - 22px)' }}>
              {meterTaskRateList?.map((item) => (
                <Col span={8} key={item.label}>
                  <Rate data={item.value} title={item.label} color={item.color} />
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
        <Row className={styles.charts_bottom}>
          <Col span={10}>
            <Row justify="space-between" align="bottom" style={{ paddingRight: 20 }}>
              <SubTitle style={{ paddingTop: 26 }}>抄表记录</SubTitle>
              <Tabs
                data={METER_TYPE_OPTIONS as any}
                value={recordMeterType}
                onChange={setRecordMeterType as any}
              />
            </Row>
            <Record data={readingRecords?.records} total={readingRecords?.total} />
          </Col>
          <Col span={14}>
            <Row justify="space-between" align="bottom" style={{ paddingRight: 20 }}>
              <SubTitle style={{ paddingTop: 26 }}>抄表任务逾期情况</SubTitle>
              <Tabs
                data={METER_TYPE_OPTIONS as any}
                value={taskMeterType}
                onChange={setTaskMeterType as any}
              />
            </Row>
            <Row style={{ height: 'calc(100% - 48px)' }}>
              <Col span={12}>
                <Overdue
                  title="未完成总数"
                  total={meterTaskOverdueData?.unFinished.total}
                  data={meterTaskOverdueData?.unFinished.records}
                />
              </Col>
              <Col span={12}>
                <Overdue
                  title="已完成总数"
                  total={meterTaskOverdueData?.finished.total}
                  data={meterTaskOverdueData?.finished.records}
                />
              </Col>
            </Row>
          </Col>
        </Row>
        {/* </Row> */}
      </div>
    </Main>
  )
}
export default MeterReadingOverview
