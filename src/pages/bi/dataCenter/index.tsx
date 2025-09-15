/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-23 17:24:57
 * @Description: 智慧运营中心
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import Title from './title'
import Board1 from './board1'
import Board2 from './board2'
import Board3 from './board3'
import Board4 from './board4'
import Board5 from './board5'
import Board6 from './board6'
import Board7 from './board7'
import MapChart from './mapChart'
import styles from './index.vw.module.less'
import { BIGuide } from '@components'

const DataCenter: React.FC = () => {
  return (
    <div className={styles['bi-layout']}>
      <div className={styles.header}>
        <span className={styles.title}>智慧运营中心</span>
        <div className={styles.guide}>
          <BIGuide />
        </div>
        <div className={styles['bottom-line']}>
          <div className={styles['light-spot']} />
        </div>
      </div>
      <div className={styles.row}>
        <div className={styles['layout-left']}>
          <div>
            <Title>今日事件</Title>
            <Board1 />
          </div>
          <div>
            <Title>智慧运维</Title>
            <Board2 />
          </div>
          <div>
            <Title>设备运维情况</Title>
            <Board3 />
          </div>
        </div>
        <div className={styles['layout-center']}>
          <Board7 />
        </div>
        <div className={styles['layout-right']}>
          <div>
            <Title>视频任务</Title>
            <Board4 />
          </div>
          <div>
            <Title>设备离线排行TOP5</Title>
            <Board5 />
          </div>
          <div>
            <Title>设备异常排行TOP5</Title>
            <Board6 />
          </div>
        </div>
      </div>
      <MapChart />
    </div>
  )
}

export default DataCenter
