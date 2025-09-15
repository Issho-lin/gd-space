/*
 * @Author: linqibin
 * @Date: 2023-02-03 09:18:21
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-31 09:42:34
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from '@/layouts/bi'
import DataBoard from './board'
import { tabs } from './const'
import Community from './community'
import Title from './title'
import DeviceOverview from './deviceOverview'
import DeviceType from './deviceType'
import DataList from './data'
import ParkLine from './park'
import AccessBar from './access'
import Swiper from './swiper'
import RealTimeAlarm from './alarm'
// import AMap from '../common/map'
import styles from './index.vw.module.less'
import Header from '../common/header'
import { useCallback, useEffect, useRef, useState } from 'react'
import Tabs from '../common/tabs'
import { useApi } from '@/hooks'
import { withAMap } from '@/hoc'
import Model2D from '../common/Model2D'
import Model3D from '../common/Model3D'
import { useUserStore } from '@store/user'

const SecurityIoc: React.FC = () => {
  const {
    SelectionIoc: { useSecurityIocApi },
  } = useApi('Integration')
  const {
    fetchProjectInfo,
    projectInfo,
    fetchDeviceSituation,
    devSituation,
    online,
    fetchDeviceStatusCount,
    statusCount,
    fetchDeviceTypeCount,
    deviceType,
    fetchWarnList,
    warnList,
    fetchWarnNum,
    warnNum,
    fetchParkingData,
    parkingData,
    fetchCarFlow,
    carXAxis,
    inFlow,
    outFlow,
    fetchAccessInfo,
    accessInfo,
    fetchPersonFlow,
    personXAxis,
    personFlow,
    fetchCameraList,
    cameraList,
  } = useSecurityIocApi()

  const [projectId, setProjectId] = useState<number>()
  const [alarmType, setAlarmType] = useState<number>()
  const timer = useRef(0)
  const timer2 = useRef(0)

  const fetchSocketData = (id: number) => {
    fetchDeviceSituation({ projectId: id })
    fetchWarnList({ projectId: id })
    fetchParkingData({ projectId: id })
    fetchCarFlow({ projectId: id })
    fetchAccessInfo({ projectId: id })
    fetchPersonFlow({ projectId: id })
    fetchDeviceStatusCount({ projectId: id })
  }

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchSocketData(projectId)
    if (timer.current) {
      clearInterval(timer.current)
    }
    timer.current = window.setInterval(() => {
      fetchSocketData(projectId)
    }, 1000 * 60)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId])

  useEffect(() => {
    if (!alarmType || !projectId) {
      return
    }
    fetchWarnNum({
      type: alarmType,
      projectId,
    })
    if (timer2.current) {
      clearInterval(timer2.current)
    }
    timer2.current = window.setInterval(() => {
      fetchWarnNum({
        type: alarmType,
        projectId,
      })
    }, 1000 * 60)
  }, [alarmType, fetchWarnNum, projectId])

  useEffect(() => {
    return () => {
      if (timer.current) {
        clearInterval(timer.current)
        timer.current = 0
      }
      if (timer2.current) {
        clearInterval(timer2.current)
        timer2.current = 0
      }
    }
  }, [])

  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (!projectId) {
      return
    }
    // setLoaded(false)
    fetchProjectInfo({ projectId })
  }, [projectId, fetchProjectInfo])

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchDeviceTypeCount({ projectId })
  }, [fetchDeviceTypeCount, projectId])

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchCameraList({ projectId })
  }, [fetchCameraList, projectId])

  const onLoaded = useCallback(() => {
    setLoaded(true)
  }, [])

  const { useProjectBg } = useApi('ProjectIoc')
  const { picType, iocUrl } = useProjectBg({ projectId, iocType: 1 } as any)
  const imagePath = useUserStore((state) => state.imagePath)

  useEffect(() => {
    setLoaded(false)
  }, [picType, iocUrl])

  return (
    <Layout>
      <div className={styles['security-ioc']}>
        {!!iocUrl && `${picType}` === '1' && (
          <Model2D onLoaded={onLoaded} url={imagePath + iocUrl} />
        )}
        {!!iocUrl && `${picType}` === '2' && <Model3D onLoaded={onLoaded} url={iocUrl} />}
        {`${picType}` === '3' && <Model2D onLoaded={onLoaded} />}
        <div className={styles.topCover} />
        <div className={styles.leftCover} />
        <div className={styles.rightCover} />
        <div className={styles.bottomCover} />
        <div className={styles.header}>
          <Header type="security" projectId={projectId} setProjectId={setProjectId} />
        </div>
        {loaded && (
          <>
            <div className={styles.left}>
              <div className={styles.community}>
                <Community data={projectInfo} />
              </div>
              <div className={styles['device-overview']}>
                <Title>设备概况</Title>
                <DeviceOverview data={devSituation} online={online} />
              </div>
              <div className={styles['device-type']}>
                <Title>设备类型</Title>
                <DeviceType data={deviceType} />
              </div>
              <div className={styles['real-time-alarm']}>
                <Title>实时告警</Title>
                <RealTimeAlarm data={warnList} />
              </div>
              <div className={styles['abnormal-alarm']}>
                <Title>
                  异常告警
                  <Tabs data={tabs} onChange={setAlarmType} />
                </Title>
                <DataList data={warnNum} />
              </div>
            </div>
            <div className={styles.right}>
              <div className={styles.monitoring}>
                <Title>重点区域监控</Title>
                <Swiper data={cameraList} />
              </div>
              <div className={styles.park}>
                <Title>智慧车行</Title>
                <DataList data={parkingData} />
                <ParkLine xAxis={carXAxis} inFlow={inFlow} outFlow={outFlow} />
              </div>
              <div className={styles.access}>
                <Title>智慧人行</Title>
                <DataList data={accessInfo} />
                <AccessBar xAxis={personXAxis} data={personFlow} />
              </div>
            </div>
            <DataBoard data={statusCount} />
          </>
        )}
        {/* <AMap projectId={projectId} type={2} /> */}
      </div>
    </Layout>
  )
}
export default withAMap(SecurityIoc)
