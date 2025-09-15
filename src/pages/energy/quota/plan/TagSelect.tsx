/*
 * @Author: linqibin
 * @Date: 2024-04-28 11:57:05
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-23 11:47:25
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Dropdown } from 'antd'
import React, { useMemo, useState } from 'react'
import styles from './TagSelect.module.less'
import { TAG_MAP } from './const'

const TagSelect: React.FC<{
  children?: React.ReactNode
  value?: string
  onChange?: (v: string) => void
}> = ({ children, value = 'weekday', onChange }) => {
  const items = useMemo(() => {
    return [...TAG_MAP.entries()].map(([key, label]) => ({
      key,
      label,
      onClick: () => onChange?.(key),
    }))
  }, [onChange])

  const [visible, setVisible] = useState(false)
  const [show, setShow] = useState(false)

  const onVisible = () => {
    // setShow(true)
    setTimeout(() => {
      setVisible(true)
    }, 100)
  }

  if (!show || !onChange) {
    return (
      <>
        {!children ? (
          <div onClick={onVisible}>{TAG_MAP.get(value)}</div>
        ) : (
          <div onClick={onVisible} className={styles[value]}>
            {children}
          </div>
        )}
      </>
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
      {!children ? TAG_MAP.get(value) : <div className={styles[value]}>{children}</div>}
    </Dropdown>
  )
}
export default TagSelect
