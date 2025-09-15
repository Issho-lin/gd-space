/*
 * @Author: linqibin
 * @Date: 2021-12-23 16:31:14
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-14 14:11:17
 * @Description: 主数据统计
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './board8.vw.module.less'

const data = [
  {
    name: '项目面积',
    value: '6,492㎡',
  },
  {
    name: '已住户数',
    value: '460',
  },
  {
    name: '房间数',
    value: '680',
  },
  {
    name: '入住率',
    value: '78%',
  },
]

const Board8: React.FC = () => {
  return (
    <div className={styles.board8}>
      <ul className={styles.list}>
        {data.map((item, index) => (
          // eslint-disable-next-line react/no-array-index-key
          <li key={index} className={styles.item}>
            <span className={styles.name}>{item.name}</span>
            <span className={styles.value}>{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
export default Board8
