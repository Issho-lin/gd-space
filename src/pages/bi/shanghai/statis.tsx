/*
 * @Author: linqibin
 * @Date: 2024-09-11 10:01:28
 * @LastEditors: linqibin
 * @LastEditTime: 2025-01-16 16:25:51
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useApi } from '@hooks'
import styles from './statis.module.less'
import { useMemo } from 'react'
import { Icon } from '@components'
import cx from 'classnames'

const Statis: React.FC<{ projectIds?: string; projectNum?: number; collapsed?: boolean }> = ({
  projectIds,
  projectNum,
  collapsed,
}) => {
  const { useDevStatApi } = useApi('SecurityDevice')
  const { data } = useDevStatApi(projectIds)

  const list = useMemo(() => {
    return [
      {
        label: '项目总数',
        value: typeof projectNum === 'number' ? Number(projectNum).toLocaleString() : '--',
        icon: 'project_sum',
      },
      {
        label: '在线数',
        value: typeof data?.onLine === 'number' ? Number(data.onLine).toLocaleString() : '--',
        icon: 'device_sum',
      },
    ]
  }, [data?.onLine, projectNum])

  return (
    <div className={cx(styles.statis, { [styles.collapsed]: collapsed })}>
      {list?.map((item) => (
        <div key={item.label} className={styles.statis_item}>
          <div className={styles.info}>
            <span className={styles.statis_label}>{item.label}</span>
            <span className={styles.statis_value}>{item.value}</span>
          </div>
          <div className={styles.icon}>
            <Icon name={item.icon} size={30} color="#909092" />
          </div>
        </div>
      ))}
    </div>
  )
}
export default Statis
