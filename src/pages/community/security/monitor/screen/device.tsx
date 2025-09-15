/* eslint-disable react/no-array-index-key */
/*
 * @Author: linqibin
 * @Date: 2022-03-30 14:19:48
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-23 16:01:30
 * @Description: 设备列表
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useEffect, useMemo, useState } from 'react'
import { Icon } from '@/components'
import { Tree } from 'antd'
import cx from 'classnames'
import styles from './device.module.less'
import type { DeviceType, GroupDeviceType } from '@/api/community/security/monitor'
import type { DeviceTreeType } from '@/hooks/useApi/common'

const DeviceList: React.FC<{
  active?: string
  onClick?: (key: string, item: DeviceType) => void
  focusDevice?: DeviceType[]
  groupDevice?: GroupDeviceType[]
  floorDevice?: DeviceTreeType[]
  selectedKeys?: number[]
  onCancelCollect?: (e: React.MouseEvent<HTMLElement, MouseEvent>, id: number) => void
}> = ({
  active,
  onClick,
  focusDevice,
  groupDevice,
  floorDevice,
  selectedKeys,
  onCancelCollect,
}) => {
  const [selectedTreeKeys, setSelectedTreeKeys] = useState<React.Key[]>([])
  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([])
  const treeData = useMemo(() => {
    return groupDevice?.map((item, index) => ({
      title: item.groupName,
      key: `parent-${index}`,
      children: item.deviceList.map((dev) => ({
        title: dev.deviceName,
        key: dev.devId,
        // disabled: selectedKeys?.includes(dev.devId),
        info: dev,
      })),
    }))
  }, [groupDevice])

  const [selectedFloorKeys, setSelectedFloorKeys] = useState<React.Key[]>([])
  const [expandedFloorKeys, setExpandedFloorKeys] = useState<React.Key[]>([])

  useEffect(() => {
    console.log(active)
  }, [active])

  return (
    <div className={styles['device-list']}>
      <div className={styles.title}>
        <Icon name="collect-fill" size={15} color="#ea5532" />
        重点关注
      </div>
      <ul className={styles.list}>
        {focusDevice?.map((item) => (
          <li
            key={item.devId}
            onClick={() => {
              onClick?.(`collect-${item.devId}`, item)
              setSelectedTreeKeys([])
              setSelectedFloorKeys([])
            }}
            title={item.deviceName}
            className={cx(
              styles.item,
              { [styles.active]: active === `collect-${item.devId}` },
              { [styles.disabled]: selectedKeys?.includes(item.devId) },
            )}
            style={{ paddingLeft: 20 }}
          >
            <Icon
              name="collect-fill"
              onClick={(e) => onCancelCollect?.(e, item.devId)}
              size={13}
              color="#fadb14"
              style={{ marginRight: 10 }}
              title="取消收藏"
            />
            {item.deviceName}
          </li>
        ))}
      </ul>
      <div className={styles.title}>
        <Icon name="deviceGroup" size={15} color="#ea5532" />
        设备分组
      </div>
      {!!treeData?.length && (
        <div className={styles['group-list']}>
          <Tree
            treeData={treeData}
            selectedKeys={selectedTreeKeys}
            expandedKeys={expandedKeys}
            onExpand={setExpandedKeys}
            onSelect={(e, o) => {
              if (o.node.key.toString().startsWith('parent-')) {
                setExpandedKeys((keys) => {
                  if (keys.includes(o.node.key)) {
                    return keys.filter((key) => key !== o.node.key)
                  }
                  return [...keys, o.node.key]
                })
                return
              }
              setSelectedTreeKeys(e)
              setSelectedFloorKeys([])
              // @ts-ignore
              onClick?.(`group-${e[0]}`, o.node.info)
            }}
          />
        </div>
      )}
      <div className={styles.title}>
        <Icon name="securityMonitor" size={15} color="#ea5532" />
        所有设备
      </div>
      {!!floorDevice?.length && (
        <div className={styles['group-list']}>
          <Tree
            treeData={floorDevice}
            selectedKeys={selectedFloorKeys}
            expandedKeys={expandedFloorKeys}
            onExpand={setExpandedFloorKeys}
            onSelect={(e, o) => {
              console.log(e, o)
              if (o.node.dataType !== 'device') {
                setExpandedFloorKeys((keys) => {
                  if (keys.includes(o.node.key)) {
                    return keys.filter((key) => key !== o.node.key)
                  }
                  return [...keys, o.node.key]
                })
                return
              }
              console.log(e, o)
              setSelectedFloorKeys(e)
              setSelectedTreeKeys([])
              // @ts-ignore
              onClick?.(`all-${e[0]}`, { ...o.node, ...o.node.extra })
            }}
          />
        </div>
      )}

      {/* <ul className={styles.list}>
        {projectDevice?.map((item) => (
          <li
            key={item.devId}
            onClick={() => {
              onClick?.(`all-${item.devId}`, item)
              setSelectedTreeKeys([])
            }}
            title={item.deviceName}
            className={cx(
              styles.item,
              { [styles.active]: active === `all-${item.devId}` },
              { [styles.disabled]: selectedKeys?.includes(item.devId) },
            )}
          >
            {item.deviceName}
          </li>
        ))}
      </ul> */}
    </div>
  )
}
export default DeviceList
