/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-14 14:27:52
 * @Description: 视频任务
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import GaugeChart from './gaugeChart'
import styles from './board4.vw.module.less'

const Board4: React.FC = () => {
  return (
    <div className={styles.board4}>
      <ul className={styles.list}>
        <li>
          <span>今日任务数</span>
          <i>28</i>
        </li>
        <li>
          <span>发现异常</span>
          <i>0</i>
        </li>
        <li>
          <span>已处理异常</span>
          <i>0</i>
        </li>
      </ul>
      <div className={styles.charts}>
        <div>
          <GaugeChart data={80} name="任务完成率" />
        </div>
        <div>
          <GaugeChart
            data={0}
            name="未处理异常"
            axisColor="#ff733e"
            lineColor="#e5511e"
            ringColor="#fcc30b"
          />
        </div>
      </div>
    </div>
  )
}
export default Board4
