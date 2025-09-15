/*
 * @Author: linqibin
 * @Date: 2022-03-18 15:37:26
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 11:21:28
 * @Description: 新版本数据统计卡
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './dataStatis.module.less'
import cx from 'classnames'
import { useApi } from '@/hooks'
import { useEffect } from 'react'

type PropsType = {
  style?: React.CSSProperties
  valueSize?: number
}

const DataStatis: React.FC<PropsType> = ({ style }) => {
  const {
    LightingOverview: { useDeviceStatis },
  } = useApi('Lighting')
  const { statistics, fetchLightingDeviceStatistics } = useDeviceStatis()

  useEffect(() => {
    fetchLightingDeviceStatistics()
  }, [fetchLightingDeviceStatistics])

  return (
    <div className={styles['data-statis']} style={style}>
      {statistics.map((item) => (
        <div key={item.key} className={styles.item}>
          <div className={styles.info}>
            <span className={styles.name}>{item.label}</span>
            <span className={styles.value}>{(item.value || 0).toLocaleString()}</span>
          </div>
          <div className={cx(styles.icon, styles[item.key])} />
        </div>
      ))}
    </div>
  )
}
export default DataStatis
