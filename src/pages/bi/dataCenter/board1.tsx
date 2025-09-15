/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-15 09:13:54
 * @Description: 今日事件
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './board1.vw.module.less'

const Board1: React.FC = () => {
  return (
    <div className={styles.board1}>
      <ul className={styles.list}>
        <li>
          <span>事件总数</span>
          <i>0</i>
        </li>
        <li>
          <span>已处理</span>
          <i>0</i>
        </li>
        <li>
          <span>未处理</span>
          <i>0</i>
        </li>
        <li>
          <span>处理率</span>
          <i>0%</i>
        </li>
      </ul>
    </div>
  )
}
export default Board1
