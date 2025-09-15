/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-19 16:06:27
 * @Description: 智慧运维
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import BarChart from '../dataCenter/barChart'
import { option } from '../dataCenter/board2'
import styles from './board1.vw.module.less'

const statis = [
  {
    key: 1,
    name: '总设备量',
    num: 151,
  },
  {
    key: 2,
    name: '在线设备',
    num: 16,
  },
  {
    key: 3,
    name: '异常设备',
    num: 0,
  },
  {
    key: 4,
    name: '离线设备',
    num: 135,
  },
]

const Board5: React.FC = () => {
  return (
    <>
      <ul className={styles.statis}>
        {statis.map((o) => (
          <li key={o.key}>
            <span className={styles.num}>{o.num}</span>
            <span className={styles.name}>{o.name}</span>
          </li>
        ))}
      </ul>
      <div className={styles.charts}>
        <BarChart option={option} height="10.2vw" />
      </div>
    </>
  )
}
export default Board5
