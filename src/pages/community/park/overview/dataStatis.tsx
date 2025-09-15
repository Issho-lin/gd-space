/*
 * @Author: linqibin
 * @Date: 2022-03-18 15:37:26
 * @LastEditors: liuyue
 * @LastEditTime: 2022-12-14 15:21:17
 * @Description: 新版本数据统计卡
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './dataStatis.module.less'
import cx from 'classnames'

type PropsType = {
  data: {
    key: string
    name: string
    value?: string
  }[]
  style?: React.CSSProperties
  valueSize?: number
}

const DataStatis: React.FC<PropsType> = ({ data, style }) => {
  return (
    <div className={styles['data-statis']} style={style}>
      {data.map((item) => (
        <div key={item.key} className={styles.item}>
          <div className={styles.info}>
            <span className={styles.name}>{item.name}</span>
            <span className={styles.value}>{item.value || 0}</span>
          </div>

          <div className={cx(styles.icon, styles[item.key])} />
        </div>
      ))}
    </div>
  )
}
export default DataStatis
