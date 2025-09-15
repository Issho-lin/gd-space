/*
 * @Author: linqibin
 * @Date: 2022-04-06 10:38:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-29 16:35:44
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useStyleStore } from '@store/style'
import { operateStatus } from './const'
import styles from './status.module.less'

const colors = ['#cdcbcb', '#2ea63f', '#f46143', '#FB7824']

const Status: React.FC<{
  status: number
}> = ({ status }) => {
  const { label } = operateStatus.find((item) => item.value === status) || {}
  const theme = useStyleStore((state) => state.theme)
  if (theme === 'dark') {
    return (
      <span
        className={styles.status}
        style={{
          color: colors[status],
          borderColor: colors[status],
        }}
      >
        {label}
      </span>
    )
  }
  return (
    <span
      className={styles.status}
      style={{
        color: '#FFFFFF',
        backgroundColor: colors[status],
      }}
    >
      {label}
    </span>
  )
}
export default Status
