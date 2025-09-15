/*
 * @Author: linqibin
 * @Date: 2022-04-26 14:32:36
 * @LastEditors: linqibin
 * @LastEditTime: 2022-07-06 14:29:14
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import RoomSelect from './room'
import { Icon, Search } from '@/components'
import { Empty } from 'antd'
import cx from 'classnames'
import styles from './left.module.less'
import type { MonitorDeviceType } from '@/api/community/building/monitor'

type PropsType = {
  roomOptions: OptionsType[]
  onRoomChange?: (key: number) => void
  list: MonitorDeviceType[]
  onDeviceChange?: (item: MonitorDeviceType) => void
  statis?: {
    label: string
    value: string
  }[]
  onFocus?: (focus: number, devId: number) => void
  refresh?: boolean
}

const LeftList: React.FC<PropsType> = ({
  roomOptions,
  onRoomChange,
  list,
  onDeviceChange,
  statis,
  onFocus,
  refresh,
}) => {
  const listRef = useRef<HTMLUListElement>(null)

  const [active, setActive] = useState(1)
  const [deviceName, setDeviceName] = useState('')

  const handleDeviceChange = useCallback(
    (item: MonitorDeviceType) => {
      onDeviceChange?.(item)
      setActive(item.id)
    },
    [onDeviceChange],
  )

  const onSearch = useCallback((v) => {
    console.log(v)
    setDeviceName(v)
  }, [])

  const data = useMemo(() => {
    if (!deviceName) {
      return list
    }
    return list.filter((item) => item.deviceName.includes(deviceName))
  }, [deviceName, list])

  useEffect(() => {
    if (!data.length || !refresh) {
      return
    }
    handleDeviceChange(data[0])
    const { current } = listRef
    if (!current) {
      return
    }
    current.scrollTo(0, 0)
  }, [handleDeviceChange, data, refresh])
  return (
    <div className={styles.left}>
      <RoomSelect roomOptions={roomOptions} onChange={onRoomChange} />
      <div className={styles.status}>
        {statis?.map((item, index) => (
          // eslint-disable-next-line react/no-array-index-key
          <span key={index} className={styles['status-item']}>
            {item.label} {item.value}
          </span>
        ))}
      </div>
      <div className={styles.search}>
        <Search style={{ width: 212 }} placeholder="搜索设备名称" onSearch={onSearch} />
      </div>
      {!!data?.length ? (
        <ul ref={listRef} className={styles.list}>
          {data.map((item) => (
            <li
              key={item.id}
              onClick={() => handleDeviceChange(item)}
              className={cx(
                styles['list-item'],
                { [styles.active]: active === item.id },
                { [styles.fail]: item.collectData === '0.0' },
                { [styles.alarm]: (item.alarmData || null) === '1' },
              )}
            >
              <div className={styles['list-item-content']}>
                <span>{item.deviceName}</span>
                {/* {item.isFocus === 1 && <Icon type="collect-fill" size={14} color="#FBB735" />} */}
                {item.isFocus === 0 ? (
                  <Icon
                    name="collect-fill"
                    size={14}
                    color="#DBDBDB"
                    onClick={(e) => {
                      e.stopPropagation()
                      onFocus?.(item.isFocus, item.id)
                    }}
                  />
                ) : (
                  // <Popconfirm
                  //   title="是否确认取消关注？"
                  //   onConfirm={(e) => {
                  //     e?.stopPropagation()
                  //     onFocus?.(item.isFocus, item.id)
                  //   }}
                  //   onCancel={(e) => e?.stopPropagation()}
                  // >

                  // </Popconfirm>
                  <Icon
                    name="collect-fill"
                    size={14}
                    color="#FBB735"
                    onClick={(e) => {
                      e.stopPropagation()
                      onFocus?.(item.isFocus, item.id)
                    }}
                  />
                )}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <Empty
          description="暂无设备"
          style={{ marginTop: 40 }}
          imageStyle={{ transform: 'scale(0.8)' }}
        />
      )}
    </div>
  )
}
export default LeftList
