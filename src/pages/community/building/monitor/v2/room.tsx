/*
 * @Author: linqibin
 * @Date: 2022-07-08 16:21:29
 * @LastEditors: linqibin
 * @LastEditTime: 2022-07-12 14:58:37
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Icon } from '@/components'
import { Dropdown, Menu } from 'antd'
import { useCallback, useEffect, useMemo, useState } from 'react'
import styles from './room.module.less'

type PropsType = {
  roomOptions: OptionsType[]
  onChange?: (key: number) => void
}

const RoomSelector: React.FC<PropsType> = ({ roomOptions, onChange }) => {
  const [curRoom, setCurRoom] = useState<OptionsType>({
    value: 0,
    label: '全部区域',
  })

  const options = useMemo(() => {
    return [
      {
        value: 0,
        label: '全部区域',
      },
    ].concat(roomOptions)
  }, [roomOptions])

  const onClick = useCallback(
    (item) => {
      setCurRoom(item)
      onChange?.(item.value)
    },
    [onChange],
  )

  useEffect(() => {
    if (roomOptions.length > 0) {
      onClick({
        value: 0,
        label: '全部区域',
      })
    }
  }, [onClick, roomOptions])
  return (
    <Dropdown
      trigger={['click']}
      overlay={
        <Menu className="room-menu">
          {options?.map((item) => (
            <Menu.Item key={item.value} onClick={() => onClick(item)}>
              {item.label}
            </Menu.Item>
          ))}
        </Menu>
      }
    >
      <h3 className={styles['cur-name']}>
        <div className={styles.left}>
          <Icon name="pump" size={18} className={styles.icon} />
          <span className={styles.text}>{curRoom?.value === 0 ? '全部区域' : curRoom?.label}</span>
        </div>
        <Icon name="dropdown" size={12} className={styles.arrow} />
      </h3>
    </Dropdown>
  )
}
export default RoomSelector
