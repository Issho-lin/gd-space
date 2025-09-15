/*
 * @Author: linqibin
 * @Date: 2023-05-16 18:34:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 11:22:42
 * @Description: 照明数据概览
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import MainWithCard from '@/layouts/withCard'
import DataStatis from './dataStatis'
import styles from './index.module.less'
import RecentContrast from './recentContrast'
import YearContrast from './yearContrast'
import YearAnalyse from './yearAnalyse'
import AlarmList from './alarm'
import EnergyChart from './energyChart'

const LightingOverview: React.FC = () => {
  return (
    <MainWithCard
      content={<div className={styles.content} />}
      className={styles['lighting-overview']}
    >
      <div className={styles.top}>
        <DataStatis />
      </div>
      <div className={styles.center}>
        <div className={styles.cn_top}>
          <div className={styles.cn_top_left}>
            <RecentContrast />
          </div>
          <div className={styles.cn_top_right}>
            <YearContrast />
          </div>
        </div>
        <div className={styles.cn_bottom}>
          <YearAnalyse />
        </div>
      </div>
      <div className={styles.bottom}>
        <div className={styles.btm_left}>
          <EnergyChart />
        </div>
        <div className={styles.btm_right}>
          <AlarmList />
        </div>
      </div>
    </MainWithCard>
  )
}
export default LightingOverview
