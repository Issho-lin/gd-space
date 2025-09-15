/*
 * @Author: linqibin
 * @Date: 2022-02-22 16:48:15
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 17:17:19
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import cx from 'classnames'
import styles from './tabs.module.less'

type PropsType = {
  data: {
    value: string
    label: string
  }[]
  value?: string
  onChange?: (active: string) => void
  version?: number
}

const Tabs: React.FC<PropsType> = ({ data, value, onChange }) => {
  return (
    <ul className={cx(styles.tabs)}>
      {data.map((item) => (
        <li
          key={item.value}
          className={cx({ [styles.active]: value === item.value })}
          onClick={() => onChange?.(item.value)}
        >
          {item.label}
        </li>
      ))}
    </ul>
  )
}
export default Tabs
