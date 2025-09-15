/*
 * @Author: linqibin
 * @Date: 2023-01-06 17:50:22
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 18:10:59
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import cx from 'classnames'
import { useEffect, useState } from 'react'
import styles from './tabs.module.less'

const defaultData = [
  // {
  //   value: 0,
  //   label: '当日',
  // },
  {
    value: 1,
    label: '当月',
  },
  {
    value: 2,
    label: '当年',
  },
]

interface IP {
  onChange?: (active: number) => void
  data?: typeof defaultData
}

const Tabs: React.FC<IP> = ({ onChange, data = defaultData }) => {
  const [active, setActive] = useState(data[0].value)

  useEffect(() => {
    onChange?.(active)
  }, [active, onChange])
  return (
    <ul className={styles.tabs}>
      {data.map((item) => (
        <li
          key={item.value}
          onClick={() => setActive(item.value)}
          className={cx(styles.tab_item, { [styles.active]: item.value === active })}
        >
          {item.label}
        </li>
      ))}
    </ul>
  )
}
export default Tabs
