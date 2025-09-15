/*
 * @Author: linqibin
 * @Date: 2025-05-14 17:31:56
 * @LastEditors: linqibin
 * @LastEditTime: 2025-06-06 17:52:06
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import styles from './index.module.less'
import DataStatis from '@/pages/community/park/overview/dataStatis'
import { useEffect, useMemo } from 'react'
import Title from '@/pages/community/access/overview/title'
import ProjectInfo from '@/pages/community/access/overview/projectInfo'
import ParkFlowLine from './flow'
import AlarmLine from './alarm'
import OrderStatis from './orderStatis'
import OrderScroll from './orderScroll'
import PassScroll from './passScroll'
import AlarmScroll from './alarmScroll'
import { useApi } from '@hooks'
import { useProjectStore } from '@store/projects'

const ServiceAreaOverview: React.FC = () => {
  const { useServiceAreaOverviewApi } = useApi('ServiceArea')
  const { getCarStatistics, carStatistics } = useServiceAreaOverviewApi()

  useEffect(() => {
    getCarStatistics()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const { useDayStatisticAPi } = useApi('SecurityOverview')
  const { fetchDayStatistic } = useDayStatisticAPi()
  useEffect(() => {
    fetchDayStatistic()
  }, [fetchDayStatistic])

  const projectCount = useProjectStore((state) => state.projectCount)

  const statisData = useMemo(() => {
    return [
      {
        key: 'projectNum',
        name: '项目数',
        value: projectCount,
      },
      {
        key: 'parkingTotal',
        name: '驶入车辆总数',
        value: carStatistics?.entryCarCount,
      },
      {
        key: 'dayFlowTotal',
        name: '车流量',
        value: carStatistics?.totalTraffic,
      },
      {
        key: 'parkingLot',
        name: '驶出车辆总数',
        value: carStatistics?.exitCarCount,
      },
      {
        key: 'parkingRate',
        name: '在场车辆总数',
        value: carStatistics?.onSiteCarCount,
      },
    ]
  }, [carStatistics, projectCount])

  return (
    <Main className={styles['park-overview']}>
      <div className={styles.top}>
        <DataStatis data={statisData as any} valueSize={18} />
      </div>
      <div className={styles.content_top}>
        <div className={styles.t_left}>
          <Title version={4}>项目信息</Title>
          <ProjectInfo count={projectCount} version={2} />
        </div>
        <div className={styles.t_center}>
          <Title version={4}>车辆流量趋势</Title>
          <ParkFlowLine />
        </div>
        <div className={styles.t_right}>
          <Title version={4}>通行实时记录</Title>
          <PassScroll />
        </div>
      </div>
      <div className={styles.content_bottom}>
        <div className={styles.b_left}>
          <Title version={4}>告警统计</Title>
          <AlarmLine />
        </div>
        <div className={styles.b_center}>
          <Title version={4}>工单统计</Title>
          <OrderStatis />
          <OrderScroll />
        </div>
        <div className={styles.b_right}>
          <Title version={4}>实时告警</Title>
          <AlarmScroll />
        </div>
      </div>
    </Main>
  )
}
export default ServiceAreaOverview
