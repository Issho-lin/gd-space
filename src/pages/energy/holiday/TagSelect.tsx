/*
 * @Author: linqibin
 * @Date: 2024-04-28 11:57:05
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-14 14:48:18
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Dropdown, message } from 'antd'
import React, { useMemo, useState } from 'react'
import styles from './TagSelect.module.less'
import { TAG_MAP } from './const'
import dayjs from 'dayjs'

const TagSelect: React.FC<{
  children?: React.ReactNode
  locked?: boolean
  value?: string
  date?: string
  onChange?: (v: string) => void
}> = ({ children, locked, value = 'weekday', onChange, date }) => {
  const items = useMemo(() => {
    return [...TAG_MAP.entries()].map(([key, label]) => ({
      key,
      label,
      onClick: () => onChange?.(key),
    }))
  }, [onChange])

  const [visible, setVisible] = useState(false)
  const [show, setShow] = useState(false)

  const validDate = useMemo(() => {
    return dayjs(date).add(1, 'day').isAfter(dayjs())
  }, [date])

  const onVisible = () => {
    if (locked) return
    if (!validDate) {
      message.info('过去的节假日类型不可修改，只能修改未来的日类型')
      return
    }
    setShow(true)
    setTimeout(() => {
      setVisible(true)
    }, 100)
  }

  if (!show || locked || !validDate) {
    return (
      <div onClick={onVisible} className={styles[value]}>
        {children}
      </div>
    )
  }

  return (
    <Dropdown
      menu={{ items }}
      trigger={['click']}
      placement="bottomLeft"
      arrow
      destroyPopupOnHide
      open={visible}
      onOpenChange={(v) => {
        setVisible(v)
        if (!v) {
          setTimeout(() => {
            setShow(false)
          }, 100)
        }
      }}
    >
      <div className={styles[value]}>{children}</div>
    </Dropdown>
  )
}
export default TagSelect
