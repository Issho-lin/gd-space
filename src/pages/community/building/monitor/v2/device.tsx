/*
 * @Author: linqibin
 * @Date: 2022-07-11 08:42:41
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 16:54:05
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { Empty, Icon, Modal } from '@/components'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { getLcm } from '@/utils/math'
import cx from 'classnames'
import MonitorMain from '../main'
import styles from './device.module.less'
import type { MonitorDeviceNewType } from '@/api/community/building/monitor'

const DeviceCard: React.FC<{
  data: MonitorDeviceNewType
  onClick?: (item: MonitorDeviceNewType) => void
  onFocus?: (focus: number, devId: number) => void
}> = ({ data, onClick, onFocus }) => {
  const monitoringItem = useMemo(() => {
    if (!data.monitoringProjectVO) {
      return []
    }
    const others = data.monitoringProjectVO
      .slice(2)
      ?.sort(
        (a, b) => (a.dataItemName + a.collectData).length - (b.dataItemName + b.collectData).length,
      )
      ?.slice(0, 2)
    return [...data.monitoringProjectVO.slice(0, 2), ...others]
  }, [data.monitoringProjectVO])

  return (
    <div
      className={cx(
        styles['device-card'],
        // 1.0运行，0.0停止
        { [styles.fail]: data.collectData === '0.0' },
        // "1"是告警
        { [styles.alarm]: data.alarmData === '1' },
      )}
      onClick={() => onClick?.(data)}
    >
      <h3 className={styles.header}>
        <div className={styles.left}>
          {data.isFocus === 0 ? (
            <Icon
              name="collect-fill"
              size={14}
              color="#DBDBDB"
              onClick={(e) => {
                e.stopPropagation()
                onFocus?.(data.isFocus, data.id)
              }}
            />
          ) : (
            <Icon
              name="collect-fill"
              size={14}
              color="#FBB735"
              onClick={(e) => {
                e.stopPropagation()
                onFocus?.(data.isFocus, data.id)
              }}
            />
          )}
          <span className={styles.name}>{data.deviceName}</span>
        </div>
        <span className={styles.status}>
          {data.alarmData === '1' ? '异常' : data.collectData === '0.0' ? '停止' : '正常'}
        </span>
      </h3>
      <div className={styles.info}>
        <div className={styles.device}>
          <Icon name={data.deviceTypeCode} size={30} color="#50C1F0" className={styles.icon} />
          <div className={cx(styles.signal, { [styles.stop]: data.collectData === '0.0' })}>
            <svg
              viewBox="0 0 1024 1024"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              // eslint-disable-next-line react/no-unknown-property
              p-id="7949"
              width="20"
              height="20"
            >
              <path
                d="M465.80622187 807.36711147c0-11.6963552 5.00622187-25.03111147 13.33475625-35.04355627 66.7648-71.77102187 103.49226667-163.52142187 103.49226668-260.3235552s-36.72746667-190.2364448-103.49226668-260.3235552c-18.34097814-20.02488853-18.34097813-51.74613332 1.68391041-70.08711147 21.7088-20.02488853 53.38453333-20.02488852 71.77102294 0 85.10577813 90.112 130.16177813 206.93902187 130.16177706 330.41066667s-46.73991147 240.29866667-130.16177706 330.41066667c-18.38648852 20.02488853-50.06222187 21.7088-70.08711147 1.68391147-10.0124448-10.0124448-16.70257813-23.39271147-16.70257813-36.72746667z"
                fill="#50C1F0"
                // eslint-disable-next-line react/no-unknown-property
                p-id="7951"
              />
            </svg>
            <svg
              viewBox="0 0 1024 1024"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              // eslint-disable-next-line react/no-unknown-property
              p-id="7949"
              width="20"
              height="20"
            >
              <path
                d="M620.99911147 962.56c0-11.6963552 5.00622187-25.03111147 13.33475521-35.0435552A595.60391147 595.60391147 0 0 0 802.90702188 512c0-155.19288853-60.07466667-303.7411552-166.88924375-415.5164448-20.02488853-20.02488853-20.02488853-51.74613333 0-71.77102187 20.02488853-18.34097814 51.74613332-18.34097813 70.0871104 1.68391147C832.9443552 158.19662187 903.03146667 330.09208853 903.03146667 512c0 181.86240001-70.08711147 353.75786667-195.24266667 485.6035552-18.38648852 20.02488853-50.06222187 20.02488853-70.08711147 1.6384a47.3315552 47.3315552 0 0 1-16.70257706-36.6819552z"
                fill="#50C1F0"
                // eslint-disable-next-line react/no-unknown-property
                p-id="7952"
              />
            </svg>
          </div>
        </div>
        <div className={styles.error}>
          <span className={styles['error-item']}>
            今日异常
            <i>{data.typeAndErrorVO?.todayErrorNum || 0}</i>
          </span>
          <span className={styles['error-item']}>
            总异常
            <i>{data.typeAndErrorVO?.totalErrorNum || 0}</i>
          </span>
        </div>
      </div>
      <ul className={styles['data-item']}>
        {monitoringItem?.map((item) => (
          <li key={item.dataItemId}>
            {item.dataItemName}
            {!!item.unit ? `(${item.unit}) ` : ' '}
            {item.collectData}
          </li>
        ))}
      </ul>
    </div>
  )
}

const DeviceList: React.FC<{
  data: MonitorDeviceNewType[]
  searchKey?: string
  collapse?: boolean
  projectId?: number
  onFocus?: (focus: number, devId: number) => void
}> = ({ data, searchKey, collapse, projectId, onFocus }) => {
  const [deviceInfo, setDeviceInfo] = useState<MonitorDeviceNewType>()
  const [dataItemId, setDataItemId] = useState(0)
  const [visible, setVisible] = useState(false)

  const dom = useRef<HTMLDivElement>(null)

  const list = useMemo(() => {
    if (!searchKey) {
      return [...data]
    }
    const _data = data.filter((item) => item.deviceName.includes(searchKey))
    return [..._data]
  }, [data, searchKey])

  const all = useMemo(() => {
    const { length } = list
    if (!length) {
      return []
    }
    const len = getLcm(3, 4, 5)
    if (length < len) {
      list.length = len
      console.log(list)
      // @ts-ignore
      return list.fill(undefined, length, len)
    }
    return list
  }, [list])

  const onDeviceClick = useCallback((item) => {
    setVisible(true)
    setDeviceInfo(item)
  }, [])

  const handleLoadMore = useCallback(() => {
    const { current } = dom
    if (!current) {
      return
    }
    const { scrollTop, scrollHeight, clientHeight } = current
    if (scrollTop + clientHeight >= scrollHeight) {
      console.log('触底了...')
    }
  }, [])

  useEffect(() => {
    const { current } = dom
    if (!current) {
      return
    }
    current.addEventListener('scroll', handleLoadMore)
    return () => {
      current.removeEventListener('scroll', handleLoadMore)
    }
  }, [handleLoadMore])

  return (
    <>
      <div ref={dom} className={styles['scroll-container']}>
        {all.length > 0 ? (
          <div className={cx(styles['device-list'], { [styles.collapsed]: collapse })}>
            {all.map((item, index) =>
              !!item ? (
                <DeviceCard
                  key={item.deviceId}
                  data={item}
                  onClick={onDeviceClick}
                  onFocus={onFocus}
                />
              ) : (
                // eslint-disable-next-line react/no-array-index-key
                <div key={`key-${index}`} className={styles.pad} />
              ),
            )}
          </div>
        ) : (
          <div className={styles.empty}>
            <Empty />
          </div>
        )}
      </div>
      <Modal
        visible={visible}
        onCancel={() => setVisible(false)}
        width={900}
        title="设备实时监测"
        footer={null}
      >
        <MonitorMain
          visible={visible}
          deviceInfo={deviceInfo}
          active={dataItemId}
          onChange={setDataItemId}
          projectId={projectId}
          status={deviceInfo?.alarmData === '1' ? 0 : deviceInfo?.collectData === '1.0' ? 1 : 2}
        />
      </Modal>
    </>
  )
}
export default DeviceList
