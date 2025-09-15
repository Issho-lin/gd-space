/*
 * @Author: linqibin
 * @Date: 2022-04-26 14:38:20
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 16:57:19
 * @Description: 房间区域选择
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Dropdown, Menu } from 'antd'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Icon } from '@/components'
import styles from './room.module.less'

type PropsType = {
  roomOptions: OptionsType[]
  onChange?: (key: number) => void
}

const RoomSelect: React.FC<PropsType> = ({ roomOptions, onChange }) => {
  const [curRoom, setCurRoom] = useState<OptionsType>({
    value: 0,
    label: '全部',
  })

  const options = useMemo(() => {
    return [
      {
        value: 0,
        label: '全部',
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
        label: '全部',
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
        <span className={styles.icon}>
          <Icon name="pump" size={18} color="#317CE5" />
        </span>
        <span className={styles.text}>
          {curRoom?.value === 0 ? `全部区域（${roomOptions.length}）` : curRoom?.label}
        </span>
      </h3>
    </Dropdown>
  )
}
export default RoomSelect
