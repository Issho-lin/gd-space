/*
 * @Author: linqibin
 * @Date: 2023-02-06 14:15:14
 * @LastEditors: linqibin
 * @LastEditTime: 2023-03-15 10:46:34
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import cx from 'classnames'
import { useEffect, useState } from 'react'
import styles from './tabs.vw.module.less'

interface IP {
  data: {
    value: any
    label: string
  }[]
  onChange?: (v: number) => void
}

const Tabs: React.FC<IP> = ({ data, onChange }) => {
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
