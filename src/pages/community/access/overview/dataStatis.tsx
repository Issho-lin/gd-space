/*
 * @Author: linqibin
 * @Date: 2022-03-18 15:37:26
 * @LastEditors: liuyue
 * @LastEditTime: 2022-07-12 12:03:08
 * @Description: 新版本数据统计卡
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './dataStatis.module.less'

type PropsType = {
  data: {
    key: string
    name: string
    value?: string
    color: string
  }[]
  style?: React.CSSProperties
  valueSize?: number
  iconArr: string[]
}

const DataStatis: React.FC<PropsType> = ({ data, style, valueSize = 22, iconArr }) => {
  return (
    <div className={styles['data-statis']} style={style}>
      {data.map((item, index) => (
        <div key={item.key} className={styles.item}>
          <img src={iconArr[index]} alt="" className={styles.img} />

          <div className={styles.info}>
            <span className={styles.name} style={{ marginBottom: valueSize > 20 ? 6 : 0 }}>
              {item.name}
            </span>
            <span
              className={styles.value}
              style={{ fontSize: valueSize, lineHeight: `${valueSize + 7}px` }}
            >
              {item.value || 0}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
export default DataStatis
