/*
 * @Author: linqibin
 * @Date: 2024-01-24 10:05:16
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-04 14:44:00
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon } from '@/components'
import styles from './progress.module.less'
import { useMemo, useState } from 'react'
import cx from 'classnames'
import type { ResProcessRateInfo } from '@/api/integration/lighting'

interface IProps {
  progressInfo?: ResProcessRateInfo
  onClose?: () => void
}

const Progress: React.FC<IProps> = ({ progressInfo, onClose }) => {
  const [open, setOpen] = useState(false)

  const itemList = useMemo(() => {
    if (!progressInfo) {
      return []
    }
    return progressInfo.itemStatusList
      .map((item) => ({
        ...item,
        status: item.statusDesc.includes('成功')
          ? 1
          : item.statusDesc.includes('处理中')
          ? 99
          : item.statusDesc.includes('取消')
          ? 98
          : item.statusDesc.includes('不存在')
          ? 97
          : 2,
      }))
      .sort((a, b) => a.status - b.status)
  }, [progressInfo])

  const finished = useMemo(() => {
    if (!progressInfo) {
      return true
    }
    return progressInfo.processCount === progressInfo.totalCount
  }, [progressInfo])

  if (!progressInfo?.totalCount) {
    return null
  }

  return (
    <div className={cx(styles.panel, { [styles.open]: open })}>
      <div className={styles.header}>
        <div className={styles.header_left} onClick={() => setOpen((pre) => !pre)}>
          <span
            className={styles.inhand_icon}
            style={{ background: finished ? '#e7faef' : '#FDEEEB' }}
          >
            {finished ? (
              <Icon name="ok1" size={22} color="#74E0A3" />
            ) : (
              <Icon name="inhand" size={18} color="#EA5532" />
            )}
          </span>
          <span className={styles.tip}>{progressInfo.statusDesc}</span>
          <Icon className={styles.overlay_icon} name="overlay" size={16} color="#BDBDBD" />
          {!finished && (
            <div
              className={styles.progress}
              style={{ width: `${(progressInfo.processCount / progressInfo.totalCount) * 100}%` }}
            />
          )}
        </div>
        <div className={styles.header_right}>
          <Icon name="close" color="#ffffff" onClick={onClose} />
        </div>
      </div>
      <div className={styles.content}>
        <ul className={styles.list}>
          {itemList.map((item) => (
            <li key={item.id} className={styles.list_item}>
              <div className={styles.list_item_left}>
                <Icon
                  name="light_ctrl"
                  size={20}
                  color={item.status === 1 ? '#d2f5e1' : '#f9c8bd'}
                />
                <span className={styles.device_name} title={item.name}>
                  {item.name}
                </span>
              </div>
              <div className={styles.list_item_right}>
                <Icon
                  name={
                    item.status === 1
                      ? 'ok'
                      : item.status === 2 || item.status === 97
                      ? 'close'
                      : ''
                  }
                  size={16}
                  color={item.status === 1 ? '#74E0A3' : '#FB3232'}
                />
                <span
                  className={styles.rst_text}
                  style={{
                    color:
                      item.status === 1 ? '#74E0A3' : item.status === 99 ? '#1D1D1D' : '#FB3232',
                  }}
                >
                  {item.statusDesc}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
export default Progress
