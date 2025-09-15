/*
 * @Author: linqibin
 * @Date: 2022-04-28 18:29:39
 * @LastEditors: liuyue
 * @LastEditTime: 2022-05-26 15:51:58
 * @Description: 重点设备能耗
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Table } from '@/components'
import { useMemo } from 'react'
//import { dataSource } from './const'
import { focusColumns } from './const'
import styles from './focus.module.less'

const FocusDeviceEnergy: React.FC<{
  focusEnergy: any[]
  type: number
}> = ({ focusEnergy, type }) => {
  const columns = useMemo(() => {
    return focusColumns(type)
  }, [type])

  return (
    <div className={styles['focus-device-energy']}>
      {focusEnergy.length >= 6 && (
        <Table
          columns={columns}
          dataSource={focusEnergy}
          pagination={false}
          scrollY={260}
          rowKey={'deviceId'}
        />
      )}
      {focusEnergy.length < 6 && (
        <Table columns={columns} dataSource={focusEnergy} pagination={false} rowKey={'deviceId'} />
      )}
    </div>
  )
}
export default FocusDeviceEnergy
