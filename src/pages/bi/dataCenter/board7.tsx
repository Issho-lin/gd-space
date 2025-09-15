/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-19 15:15:04
 * @Description: 设备统计
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './board7.vw.module.less'

const Board7: React.FC = () => {
  return (
    <div className={styles.board7}>
      <ul className={styles.list}>
        <li>
          <span className={styles.name}>总设备数</span>
          <span className={styles.value}>159</span>
        </li>
        <li>
          <span className={styles.name}>在线设备数</span>
          <span className={styles.value}>120</span>
        </li>
        <li>
          <span className={styles.name}>异常设备数</span>
          <span className={styles.value}>0</span>
        </li>
        <li>
          <span className={styles.name}>离线设备数</span>
          <span className={styles.value}>39</span>
        </li>
      </ul>
    </div>
  )
}
export default Board7
