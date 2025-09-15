/*
 * @Author: linqibin
 * @Date: 2023-06-01 14:15:33
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-07 16:49:02
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon } from '@/components'
import cx from 'classnames'
import styles from './dataPanel.module.less'

interface IP {
  data: {
    key: string
    name: string
    value: number
    unit: string
    percent?: number
  }[]
}

const DataPanel: React.FC<IP> = ({ data }) => {
  return (
    <ul className={styles['data-panel']}>
      {data.map((item) => (
        <li
          key={item.key}
          className={cx(
            styles['data-panel-item'],
            { [styles.green]: item.percent !== undefined && item.value < 0 },
            { [styles.red]: item.percent !== undefined && item.value >= 0 },
          )}
        >
          <span className={styles.name}>{item.name}</span>
          <span className={cx(styles.value)}>
            <Icon name="back" size={18} />
            {(item.percent !== undefined
              ? Math.abs(item.value)
              : Number(item.value)
            ).toLocaleString()}
            <i className={styles.unit}>{item.unit}</i>
          </span>
          {item.percent !== undefined && (
            <i className={styles.percent}>
              <Icon name="back" size={13} />
              {Math.abs(item.percent) + '%'}
            </i>
          )}
        </li>
      ))}
    </ul>
  )
}
export default DataPanel
