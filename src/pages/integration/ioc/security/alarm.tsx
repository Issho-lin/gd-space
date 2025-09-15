/*
 * @Author: linqibin
 * @Date: 2023-02-10 11:00:08
 * @LastEditors: linqibin
 * @LastEditTime: 2023-03-16 15:58:34
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import cx from 'classnames'
import { useMemo } from 'react'
import Empty from '../common/empty'
import styles from './alarm.vw.module.less'
import type { WarnListType } from '@/api/integration/securityIoc'

interface IP {
  data: WarnListType[]
}

const RealTimeAlarm: React.FC<IP> = ({ data }) => {
  const list = useMemo(() => {
    if (data.length > 3) {
      return [...data, ...data]
    }
    return data
  }, [data])
  return (
    <div className={styles.box}>
      {list.length > 0 ? (
        <ul
          className={styles.list}
          style={{
            animationDuration: `${data.length}s`,
            animationPlayState: data.length > 3 ? 'running' : 'paused',
          }}
        >
          {list.map((item, idx) => (
            // eslint-disable-next-line react/no-array-index-key
            <li key={idx} className={styles.item}>
              <div>
                <p className={styles.content}>{item.alarmData}</p>
                <span className={styles.time}>{item.alarmTime}</span>
              </div>
              <span className={cx(styles.status, { [styles.finish]: item.status === 2 })}>
                {item.status === 1 ? '待处理' : '已处理'}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <Empty />
      )}
    </div>
  )
}
export default RealTimeAlarm
