/*
 * @Author: liuyue
 * @Date:  2023-01-09 14:55:29
 * @LastEditors: liuyue
 * @LastEditTime: 2024-10-11 11:14:49
 * @Description: antd-drawer
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { Icon, Loading } from '@/components'
import { useCallback, useEffect, useRef, useState } from 'react'
import cx from 'classnames'
import styles from './index.module.less'

const DataPanel: React.FC<{
  data: any[]
  updata?: () => void
  immediately?: boolean
  loading?: boolean
  borderless?: boolean
}> = ({ data, updata, immediately = true, loading, borderless }) => {
  const [isClick, setIsClick] = useState(false)
  const timer = useRef(0)

  const onUpdata = useCallback(() => {
    setIsClick(true)
    updata?.()
    if (timer.current) {
      clearTimeout(timer.current)
    }
    timer.current = window.setTimeout(() => {
      setIsClick(false)
      timer.current = 0
    }, 1000)
  }, [updata])

  useEffect(() => {
    if (!immediately) {
      return
    }
    updata?.()
  }, [immediately, updata])

  useEffect(() => {
    return () => {
      if (timer.current) {
        clearTimeout(timer.current)
      }
    }
  }, [])

  return (
    <div className={cx(styles.dataPanel, { [styles.borderless]: borderless })}>
      <div className={styles.data}>
        {data?.map((item, idx) => {
          return (
            // eslint-disable-next-line react/no-array-index-key
            <div className={styles.item} key={idx}>
              <div className={styles.value}>{item.value}</div>
              <div className={styles.label}>{item.label}</div>
            </div>
          )
        })}
      </div>

      <div className={cx(styles.updata, { [styles.animate]: isClick })}>
        <div className={styles.btn} onClick={onUpdata}>
          {' '}
          <Icon name="refresh1" color="#fff" size={22} />
          <span style={{ marginTop: 4 }}>刷新</span>
        </div>
      </div>
      <Loading show={loading} />
    </div>
  )
}
export default DataPanel
