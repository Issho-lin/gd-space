/*
 * @Author: linqibin
 * @Date: 2022-03-18 15:37:26
 * @LastEditors: linqibin
 * @LastEditTime: 2023-01-16 09:45:37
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
    value?: string | number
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
