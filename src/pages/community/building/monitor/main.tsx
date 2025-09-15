/*
 * @Author: linqibin
 * @Date: 2022-04-26 16:43:46
 * @LastEditors: GEMDALE\linqibin linqibin@gemdale.com
 * @LastEditTime: 2022-07-27 18:09:23
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { DatePicker } from 'antd'
import { useCallback, useEffect, useRef, useState } from 'react'
import cx from 'classnames'
import dayjs from 'dayjs'
import MonitorChart from './chart'
// import { randomNumArr } from '@/utils/uuid'
import { useApi } from '@/hooks'
import Clock from './clock'
import styles from './main.module.less'
import type { MonitorDeviceType } from '@/api/community/building/monitor'

// const chartData = {
//   xAxis: new Array(12).fill(0).map((_item, index) => index * 2),
//   yAxis: randomNumArr(0, 50, 12),
// }

export type PropsType = {
  deviceInfo?: MonitorDeviceType
  projectId?: number
  active: number
  onChange?: (key: number) => void
  // 0：告警，1：运行，2：停止
  status?: 0 | 1 | 2
  visible?: boolean
}

const MonitorMain: React.FC<PropsType> = ({
  deviceInfo,
  projectId,
  onChange,
  active,
  status,
  visible,
}) => {
  const { useBuildingMonitorApi } = useApi('BuildingMonitor')
  const {
    fetchBuildingMonitorItem,
    fetchBuildingMonitorLine,
    dataItem,
    setDataItem,
    chartData,
    setChartData,
    fetchBuildingMonitorTypeAndError,
    typeAndError,
    setTypeAndError,
  } = useBuildingMonitorApi()

  const listRef = useRef<HTMLUListElement>(null)

  // const [active, setActive] = useState<number>()
  const [itemName, setItemName] = useState<string>('')
  const [date, setDate] = useState(dayjs())

  const onDataItemChange = useCallback(
    (item) => {
      onChange?.(item.dataItemId)
      setItemName(item.dataItemName)
    },
    [onChange],
  )

  useEffect(() => {
    if (!deviceInfo?.deviceId || !projectId) {
      setDataItem([])
      setTypeAndError(undefined)
      return
    }
    fetchBuildingMonitorTypeAndError({
      systemProjectId: projectId,
      deviceId: deviceInfo.deviceId,
    })
    if (!date) {
      return
    }
    fetchBuildingMonitorItem({
      // systemProjectId: 100888,
      systemProjectId: projectId,
      deviceId: deviceInfo.deviceId,
      date: dayjs(date).format('YYYY-MM-DD'),
    })
  }, [
    date,
    deviceInfo,
    fetchBuildingMonitorItem,
    fetchBuildingMonitorTypeAndError,
    projectId,
    setDataItem,
    setTypeAndError,
  ])

  useEffect(() => {
    if (!dataItem?.length) {
      setItemName('')
      return
    }
    const item = dataItem[0]
    onChange?.(item.dataItemId)
    setItemName(item.dataItemName)
    const { current } = listRef
    if (!current) {
      return
    }
    current.scrollTo(0, 0)
  }, [dataItem, onChange])

  useEffect(() => {
    if (!deviceInfo || !projectId || !date || !active) {
      setChartData({
        unit: '',
        max: '',
        data: [],
      })
      return
    }
    fetchBuildingMonitorLine({
      estateProjectId: projectId,
      // deviceId: 14,
      deviceId: deviceInfo.deviceId,
      dataItemId: active,
      date: dayjs(date).format('YYYY-MM-DD'),
      // date: '2022-05-10 10:54:00'
    })
  }, [active, date, deviceInfo, fetchBuildingMonitorLine, projectId, setChartData])

  useEffect(() => {
    if (!visible) {
      setDate(dayjs())
    }
  }, [visible])

  return (
    <div className={styles.main}>
      <h3 className={styles.title}>
        <span className={styles.text}>{deviceInfo?.deviceName || '监测设备'}</span>
        {deviceInfo && (
          <span
            className={cx(
              styles.status,
              { [styles.fail]: status === 2 },
              { [styles.alarm]: status === 0 },
            )}
          >
            {status === 0 ? '告警' : status === 1 ? '运行' : '停止'}
          </span>
        )}
      </h3>
      <div className={styles.basic}>
        <div className={styles.type}>
          <label>设备类型：</label> {typeAndError?.deviceTypeParamName || '--'}
        </div>
        <div className={styles.error}>
          今日异常 <span className={styles.num}>{typeAndError?.todayErrorNum || 0}</span>
        </div>
        <div className={styles.error}>
          总异常 <span className={styles.num}>{typeAndError?.totalErrorNum || 0}</span>
        </div>
      </div>
      <div className={styles.monitor}>
        <div className={styles.header}>
          <div className={styles.left}>
            <h3 className={styles.title}>设备运行监测</h3>
            <div className={styles.tip}>实时状态</div>
            <Clock />
          </div>
          <DatePicker
            value={date}
            onChange={setDate as any}
            style={{ width: 150 }}
            format="YYYY年MM月DD日"
            allowClear={false}
          />
        </div>
        <div className={styles['chart-box']}>
          <ul ref={listRef} className={styles.list}>
            {dataItem.map((item) => (
              <li
                key={item.id}
                onClick={() => onDataItemChange(item)}
                className={cx(styles.item, { [styles.active]: active === item.dataItemId })}
              >
                <span className={styles.label}>
                  {item.dataItemName}
                  {item.unit ? `(${item.unit})` : ''}
                </span>
                <span className={cx(styles.value, { [styles.error]: item.runningType === 1 })}>
                  {item.collectData}
                </span>
              </li>
            ))}
          </ul>
          <div className={styles.chart}>
            <MonitorChart data={chartData} itemName={itemName} />
          </div>
        </div>
      </div>
    </div>
  )
}
export default MonitorMain
