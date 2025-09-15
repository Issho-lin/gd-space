/*
 * @Author: linqibin
 * @Date: 2023-06-29 14:19:18
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-20 10:59:53
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon } from '@/components'
import { Row } from 'antd'
import { useMemo, useState } from 'react'
import RepairTypeSelect from './repairTypeSelect'
import styles from './repairType.module.less'
import type { ResRepairOrderHandle } from '@/api/facility/workOrder/repair'

interface IP {
  value?: ResRepairOrderHandle['workRepairCheckVO']['repairTypeList']
  onChange?: (value: any) => void
}

const RepairType: React.FC<IP> = ({ value, onChange }) => {
  const [showSelect, setShowSelect] = useState(false)

  const onSubmit = (data: any[]) => {
    setShowSelect(false)
    onChange?.(data)
  }

  const onClose = (id: number) => {
    onChange?.(value?.filter((item) => item.id !== id))
  }

  const totalWorkHour = useMemo(() => {
    return value?.reduce((total, item) => {
      return total + item.manHour
    }, 0)
  }, [value])

  return (
    <>
      <div className={styles.table}>
        <span className={styles.total}>参考总工时：{totalWorkHour}分钟</span>
        <div className={styles['table-header']}>维修类型</div>
        <div className={styles['table-body']}>
          {value?.map((item: any) => (
            <div key={item.id} className={styles['table-body-item']}>
              <div>{item.name}</div>
              <Row align="middle">
                <div className={styles.remark}>
                  <p>参考工时：{item.manHour}分钟</p>
                  {/* <p>参考人工费：{item.cost}元</p> */}
                </div>
                <Icon name="close-circle-fill" color="#c0c4cc" onClick={() => onClose(item.id)} />
              </Row>
            </div>
          ))}
          <div className={styles['table-body-item']}>
            <a onClick={() => setShowSelect(true)}>
              <Icon name="roundadd" />
              &nbsp; 添加
            </a>
          </div>
        </div>
      </div>
      <RepairTypeSelect
        visible={showSelect}
        onSubmit={onSubmit}
        selectedList={(value ?? []) as any}
        onCancel={() => setShowSelect(false)}
      />
    </>
  )
}

export default RepairType
