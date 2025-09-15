/*
 * @Author: linqibin
 * @Date: 2025-03-31 08:51:05
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-23 16:30:40
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import StatisCard from '@/pages/energy/meterReading/overview/statis'
import ProjectSelect from '../components/project'
import { Col, Divider, Row } from 'antd'
import styles from './index.module.less'
import { SubTitle } from '@components'
import WorkOrder from './workOrder'
import Tabs from './tabs'
import { useEffect, useState } from 'react'
import Task from './task'
import DoorFlow from './doorFlow'
import CarFlow from './carFlow'
import VideoList from './videoList'
import { useApi } from '@hooks'

// const workOrderData = [
//   {
//     name: '已完成',
//     value: 50,
//     itemStyle: { color: '#71A8FD', borderRadius: 10 },
//   },
//   {
//     name: '未完成',
//     value: 50,
//     itemStyle: { color: '#FCDD8D', borderRadius: 0 },
//   },
// ]

const tabsData = [
  { label: '近7天', value: '2' },
  { label: '近30天', value: '3' },
  { label: '近1年', value: '4' },
]

const carTabsData = [
  { label: '近7天', value: '1' },
  { label: '近30天', value: '2' },
  { label: '近1年', value: '5' },
]

const FacilityOverview: React.FC = () => {
  const [timeType1, setTimeType1] = useState('2')
  const [timeType2, setTimeType2] = useState('2')
  const [timeType3, setTimeType3] = useState('1')
  const [inspectionData, setInspectionData] = useState<any[]>([])
  const [maintenanceData, setMaintenanceData] = useState<any[]>([])

  const [projectId, setProjectId] = useState<number>()

  const {
    FacilityOverview: { useOverviewApi },
  } = useApi('Facility')
  const {
    fetchDeviceStatistic,
    deviceData,
    fetchWorkOrderCount,
    workOrderData,
    fetchInspectionTaskCount,
    fetchTimeFlowDay,
    timeFlowData,
    fetchTrafficFlowCount,
    trafficFlowData,
  } = useOverviewApi()

  useEffect(() => {
    if (projectId) {
      fetchDeviceStatistic({
        projectId,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId])

  useEffect(() => {
    if (projectId) {
      fetchWorkOrderCount({
        projectId,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId])

  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (projectId) {
      fetchInspectionTaskCount({
        projectId,
        timeType: +timeType1,
        bussType: 2,
      }).then((res) => {
        setLoaded(true)
        if (res?.length) {
          setMaintenanceData(res)
        }
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId, timeType1])

  useEffect(() => {
    if (projectId && loaded) {
      fetchInspectionTaskCount({
        projectId,
        timeType: +timeType2,
        bussType: 1,
      }).then((res) => {
        if (res?.length) {
          setInspectionData(res)
        }
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId, timeType2, loaded])

  useEffect(() => {
    if (projectId) {
      fetchTimeFlowDay({
        projectId,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId])

  useEffect(() => {
    if (projectId) {
      fetchTrafficFlowCount({
        projectId,
        type: +timeType3,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId, timeType3])

  return (
    <Main>
      <ProjectSelect divider={false} value={projectId} onChange={setProjectId} />
      <Divider />
      <StatisCard data={deviceData} />
      <div className={styles.charts}>
        <Row className={styles.charts_item}>
          <Col span={12}>
            <SubTitle>工单统计</SubTitle>
            <WorkOrder title="工单总数" data={workOrderData} />
          </Col>
          <Col span={12}>
            <SubTitle>重点区域监控</SubTitle>
            <VideoList projectId={projectId} />
          </Col>
        </Row>
        <Row className={styles.charts_item}>
          <Col span={12}>
            <Row justify="space-between" align="bottom" style={{ paddingRight: 36 }}>
              <SubTitle>维保任务</SubTitle>
              <Tabs data={tabsData} value={timeType1} onChange={setTimeType1} />
            </Row>
            <Task data={maintenanceData} />
          </Col>
          <Col span={12}>
            <Row justify="space-between" align="bottom" style={{ paddingRight: 20 }}>
              <SubTitle>巡检任务</SubTitle>
              <Tabs data={tabsData} value={timeType2} onChange={setTimeType2} />
            </Row>
            <Task data={inspectionData} />
          </Col>
        </Row>
        <Row className={styles.charts_item}>
          <Col span={12}>
            <SubTitle>门禁流量统计</SubTitle>
            <DoorFlow data={timeFlowData} />
          </Col>
          <Col span={12}>
            <Row justify="space-between" align="bottom" style={{ paddingRight: 20 }}>
              <SubTitle>车行流量统计</SubTitle>
              <Tabs data={carTabsData} value={timeType3} onChange={setTimeType3} />
            </Row>
            <CarFlow data={trafficFlowData} />
          </Col>
        </Row>
      </div>
    </Main>
  )
}
export default FacilityOverview
