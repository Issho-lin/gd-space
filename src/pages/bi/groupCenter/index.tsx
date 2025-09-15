/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-23 17:19:31
 * @Description: 数据中心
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
import Board8 from './board8'
import LedClock from '@/components/clock/led'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
import styles from './index.vw.module.less'
import { BIGuide } from '@components'

const DataCenter: React.FC = () => {
  return (
    <div className={styles['bi-layout']}>
      <div className={styles.header}>
        <BIGuide />
        <span className={styles.title}>智慧运营中心</span>
        <div className={styles['bottom-line']}>
          <div className={styles['light-spot']} />
        </div>
        <div className={styles['tool-box']}>
          <LedClock />
          <div className={styles.date}>
            <span>{dayjs().format('YYYY-MM-DD')}</span>
            <span>{dayjs().locale('zh-cn').format('dddd')}</span>
          </div>
        </div>
      </div>
      <div className={styles.row}>
        <div className={styles.left}>
          <div>
            <Title>智慧运维</Title>
            <Board1 />
          </div>
          <div>
            <Title>智慧停车</Title>
            <Board2 />
          </div>
          <div>
            <Title>智慧门禁</Title>
            <Board3 />
          </div>
        </div>
        <div className={styles.center}>
          <div>
            <Board8 />
          </div>
          <div>
            <Title>能耗统计</Title>
            <Board7 />
          </div>
        </div>
        <div className={styles.right}>
          <div>
            <Title>设备监控</Title>
            <Board4 />
          </div>
          <div>
            <Title>异常排行</Title>
            <Board5 />
          </div>
          <div>
            <Title>视频任务</Title>
            <Board6 />
          </div>
        </div>
      </div>
    </div>
  )
}

export default DataCenter
