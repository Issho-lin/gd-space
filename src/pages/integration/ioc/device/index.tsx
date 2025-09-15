/*
 * @Author: linqibin
 * @Date: 2023-02-03 10:56:25
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-31 09:53:54
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from '@/layouts/bi'
import DataBoard from '../security/board'
import Title, { TitleText } from './title'
import Energy from './energy'
import DeviceAbnormal from './abnormal'
import DeviceOverview from './deviceOverview'
import AlarmState from './alarmState'
import RealTimeAlarm from './alarm'
// import AMap from '../common/map'
import styles from './index.vw.module.less'
import Header from '../common/header'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useApi } from '@/hooks'
import { withAMap } from '@/hoc'
import cx from 'classnames'
import Model2D from '../common/Model2D'
import Model3D from '../common/Model3D'
import { useUserStore } from '@store/user'

const DeviceIoc: React.FC = () => {
  const {
    DeviceIoc: { useDeviceIocApi },
  } = useApi('Integration')
  const {
    warninginfoList,
    fetchWarninginfoList,
    // statistics,
    // percentageList,
    // fetchWarninginfoTrend,
    // warninginfoAbnormalData,
    // warninginfoAbnormalFlow,
    // fetchWarninginfoAbnormal,
    warninginfoConsumption,
    fetchWarninginfoConsumption,
    warninginfoStatusCount,
    fetchWarninginfoStatusCount,
    warninginfoTypeCount,
    fetchWarninginfoTypeCount,
  } = useDeviceIocApi()

  const [projectId, setProjectId] = useState()

  const timer = useRef(0)

  const fetchSocketData = (id: number) => {
    fetchWarninginfoList({ projectId: id })
    fetchWarninginfoStatusCount({ projectId: id })
    fetchWarninginfoConsumption({ projectId: id })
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
    return () => {
      if (timer.current) {
        clearInterval(timer.current)
        timer.current = 0
      }
    }
  }, [])

  // useEffect(() => {
  //   if (!projectId) {
  //     return
  //   }
  //   fetchWarninginfoTrend({ projectId })
  // }, [fetchWarninginfoTrend, projectId])

  // useEffect(() => {
  //   if (!projectId) {
  //     return
  //   }
  //   fetchWarninginfoEnergy({ projectId })
  // }, [fetchWarninginfoEnergy, projectId])

  // useEffect(() => {
  //   if (!projectId) {
  //     return
  //   }
  //   fetchWarninginfoAbnormal({ projectId })
  // }, [projectId, fetchWarninginfoAbnormal])

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchWarninginfoTypeCount({ projectId })
  }, [projectId, fetchWarninginfoTypeCount])

  const [loaded, setLoaded] = useState(false)

  const onLoaded = useCallback(() => {
    setLoaded(true)
  }, [])

  const { useProjectBg } = useApi('ProjectIoc')
  const { picType, iocUrl } = useProjectBg({ projectId, iocType: 2 } as any)
  const imagePath = useUserStore((state) => state.imagePath)

  useEffect(() => {
    setLoaded(false)
  }, [picType, iocUrl])

  return (
    <Layout>
      <div
        className={cx(styles['device-ioc'], { [styles.lincaoyuan]: `${projectId}` === '100944' })}
      >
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
          <Header type="device" projectId={projectId} setProjectId={setProjectId} />
        </div>
        {loaded && (
          <>
            <div className={styles.left}>
              <div className={styles.energy}>
                <Title>总能耗分析</Title>
                <Energy projectId={projectId} />
              </div>
              <div className={styles.abnormal}>
                <Title>设备异常统计</Title>
                <DeviceAbnormal projectId={projectId} />
              </div>
            </div>
            <div className={styles.right}>
              <div className={styles.device}>
                <Title>设备总览</Title>
                <DeviceOverview
                  deviceData={warninginfoStatusCount}
                  deviceType={warninginfoTypeCount}
                />
              </div>
              <div className={styles.alarm}>
                <Title>告警态势</Title>
                <AlarmState projectId={projectId} />
              </div>
            </div>
            <div className={styles.bottom}>
              <TitleText>实时告警</TitleText>
              <RealTimeAlarm realAlarmData={warninginfoList} />
            </div>
            <DataBoard data={warninginfoConsumption} />
          </>
        )}
        {/* <AMap projectId={projectId} type={1} /> */}
      </div>
    </Layout>
  )
}
export default withAMap(DeviceIoc)
