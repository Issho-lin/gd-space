/*
 * @Author: linqibin
 * @Date: 2022-02-22 16:48:15
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-27 17:39:14
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useState } from 'react'
import cx from 'classnames'
import styles from './tabs.module.less'

type PropsType = {
  data: {
    value: string
    label: string
  }[]
  style?: React.CSSProperties
  defaultValue?: string
  onChange?: (active: string) => void
}

const Tabs: React.FC<PropsType> = ({ data, style, defaultValue, onChange }) => {
  const [active, setActive] = useState<string>()

  useEffect(() => {
    if (defaultValue === undefined) {
      return
    }
    setActive(defaultValue)
  }, [defaultValue])

  useEffect(() => {
    if (active === undefined) {
      return
    }
    onChange?.(active)
  }, [active, onChange])

  return (
    <ul className={styles.tabs} style={style}>
      {data.map((item) => (
        <li
          key={item.value}
          className={cx({ [styles.active]: active === item.value })}
          onClick={() => setActive(item.value)}
        >
          {item.label}
        </li>
      ))}
    </ul>
  )
}
export default Tabs
