/*
 * @Author: linqibin
 * @Date: 2022-01-21 10:19:17
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-10 09:14:15
 * @Description: 表格设备绑定状态
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { DeviceBindStatus } from '@/assets/define/const'
import styles from './device.module.less'

const BindStatusSpan: React.FC<{
  status: number
}> = ({ status }) => {
  const { label } = DeviceBindStatus.find((item) => item.value === status) || {}
  return (
    <span
      className={styles.status}
      style={{
        color: '#FFFFFF',
        backgroundColor: status === 0 ? '#FB7824' : '#2EA63F',
      }}
    >
      {label}
    </span>
  )
}
export default BindStatusSpan
