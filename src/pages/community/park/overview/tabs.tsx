/*
 * @Author: linqibin
 * @Date: 2022-02-22 16:48:15
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 17:17:19
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useState } from 'react'
import cx from 'classnames'
import styles from './tabs.module.less'

type PropsType = {
  data: {
    value: number
    label: string
  }[]
  style?: React.CSSProperties
  defaultValue?: number
  onChange?: (active: number) => void
  version?: number
}

const Tabs: React.FC<PropsType> = ({ data, style, defaultValue, onChange, version }) => {
  const [active, setActive] = useState<number>()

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
    <ul className={cx(styles.tabs, styles[`version-${version}`])} style={style}>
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
