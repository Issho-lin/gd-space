/*
 * @Author: liuyue
 * @Date:  2023-01-09 14:55:29
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-24 09:03:24
 * @Description: antd-drawer
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { Icon, Loading, Select } from '@/components'
import { useCallback, useEffect, useRef, useState } from 'react'
import cx from 'classnames'
import styles from './index.module.less'
import { useTranslation } from 'react-i18next'
const DataPanel: React.FC<{
  data: any[]
  option?: any[]
  updata?: (v: any) => void
  onChange?: (opt: any) => void
  allowClear?: boolean
  immediately?: boolean
  showSelect?: boolean
  loading?: boolean
}> = ({
  data,
  option,
  updata,
  allowClear,
  onChange,
  immediately = true,
  showSelect = true,
  loading,
}) => {
  const { t } = useTranslation('components')
  const [subCategoryId, setSubCategoryId] = useState()
  const [isClick, setIsClick] = useState(false)
  const timer = useRef(0)
  const handleChange = useCallback(
    (values, opt) => {
      setSubCategoryId(values)
      onChange?.(opt)
    },
    [onChange],
  )
  const onUpdata = useCallback(() => {
    setIsClick(true)
    updata?.(subCategoryId)
    if (timer.current) {
      clearTimeout(timer.current)
    }
    timer.current = window.setTimeout(() => {
      setIsClick(false)
      timer.current = 0
    }, 1000)
  }, [subCategoryId, updata])
  useEffect(() => {
    if (!immediately) {
      return
    }
    updata?.(undefined)
  }, [immediately, updata])
  useEffect(() => {
    return () => {
      if (timer.current) {
        clearTimeout(timer.current)
      }
    }
  }, [])
  return (
    <div className={styles.dataPanel}>
      {showSelect && (
        <div className={styles.filter}>
          <Select
            options={option}
            placeholder={t('$请选择所属产品$')}
            style={{
              width: 300,
            }}
            onChange={handleChange}
            allowClear={allowClear}
          />
        </div>
      )}

      <div className={styles.data}>
        {data.map((item, idx) => {
          return (
            // eslint-disable-next-line react/no-array-index-key
            <div className={styles.item} key={idx}>
              <div className={styles.value}>{item.value}</div>
              <div className={styles.label}>{item.label}</div>
            </div>
          )
        })}
      </div>

      {!!updata && (
        <div
          className={cx(styles.updata, {
            [styles.animate]: isClick,
          })}
        >
          <div className={styles.btn} onClick={onUpdata}>
            {' '}
            <Icon name="refresh1" color="#fff" size={22} />
            <span
              style={{
                marginTop: 4,
              }}
            >
              {t('$刷新$')}
            </span>
          </div>
        </div>
      )}
      <Loading show={loading} />
    </div>
  )
}
export default DataPanel
