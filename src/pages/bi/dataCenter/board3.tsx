/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-15 09:10:39
 * @Description: 设备运维情况
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import GaugeChart from './gaugeChart'
import styles from './board3.vw.module.less'

const Board3: React.FC = () => {
  return (
    <div className={styles.board3}>
      <div className={styles.gauge}>
        <GaugeChart data={100} name="设备完好率" />
      </div>
      <ul className={styles.list}>
        <li>
          <span className={styles['item-name']}>在线率</span>
          <i className={styles['item-value']}>75.47%</i>
          <span className={styles.down}>
            <i className="iconfont icon-down" />
            -0.48
          </span>
        </li>
        <li>
          <span className={styles['item-name']}>异常率</span>
          <i className={styles['item-value']}>0%</i>
        </li>
        <li>
          <span className={styles['item-name']}>离线率</span>
          <i className={styles['item-value']}>24.53%</i>
          <span className={styles.up}>
            <i className="iconfont icon-up" />
            0.48
          </span>
        </li>
      </ul>
    </div>
  )
}
export default Board3
