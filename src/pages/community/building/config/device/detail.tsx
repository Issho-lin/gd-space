/*
 * @Author: linqibin
 * @Date: 2022-04-26 10:14:14
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 16:28:26
 * @Description: 楼控设备详情
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Drawer, FuncButton } from '@/components'
import { DatePicker, Tabs } from 'antd'
import MonitorChart from './chart'
import { DetailData } from './const'
import { useApi } from '@/hooks'
import { useEffect, useMemo, useState } from 'react'
import dayjs from 'dayjs'
import styles from './detail.module.less'
import type { DeviceListType } from '@/api/community/building/device'

export type DetailType = {
  deviceId?: number
  deviceName?: string
  deviceTypeName?: string
  systemProjectName?: string
  systemProjectId?: number
  areaName?: string
  // spaceName?: string
  createTime?: string
}

export type PropsType = {
  visible: boolean
  onClose?: () => void
  // data?: DetailType
  onEdit?: (record?: DeviceListType) => void
  data?: DeviceListType
}

// const chartData = {
//   xAxis: new Array(12).fill(0).map((_item, index) => index * 2),
//   yAxis: randomNumArr(0, 50, 12),
// }

const Detail: React.FC<PropsType> = ({ visible, onClose, data, onEdit }) => {
  const { useBuildingMonitorApi } = useApi('BuildingMonitor')
  const { fetchBuildingMonitorItem, dataItem, fetchBuildingMonitorLine, chartData } =
    useBuildingMonitorApi()

  const [date, setDate] = useState(dayjs())
  const [active, setActive] = useState<string>()

  // const tabs = useMemo(() => {
  //   return dataItem.map((item) => ({
  //     value: item.dataItemId,
  //     label: item.dataItemName,
  //   }))
  // }, [dataItem])

  const name = useMemo(() => {
    if (!active) {
      return ''
    }
    return dataItem.find((item) => item.dataItemId === +active)?.dataItemName
  }, [active, dataItem])

  useEffect(() => {
    console.log(name)
  }, [name])

  useEffect(() => {
    if (!data) {
      return
    }
    fetchBuildingMonitorItem({
      systemProjectId: data.systemProjectId,
      deviceId: data.deviceId,
      date: dayjs(date).format('YYYY-MM-DD'),
    })
  }, [data, date, fetchBuildingMonitorItem])

  useEffect(() => {
    if (!dataItem?.length) {
      return
    }
    const item = dataItem[0]
    if (item) setActive(`${item.dataItemId}`)
  }, [dataItem])

  useEffect(() => {
    if (!visible) {
      setActive(undefined)
      setDate(dayjs())
    }
  }, [visible])

  useEffect(() => {
    if (!active || !data || !date) {
      return
    }
    fetchBuildingMonitorLine({
      deviceId: data.deviceId,
      dataItemId: +active,
      date: dayjs(date).format('YYYY-MM-DD'),
      estateProjectId: data.systemProjectId,
    })
  }, [active, data, date, fetchBuildingMonitorLine])
  return (
    <Drawer visible={visible} width={750} title="楼控设备详情" onClose={onClose}>
      <div className={styles.content}>
        <h3 className={styles.title}>
          {data?.deviceName}
          {data?.bindStatus === 1 && (
            <FuncButton code={['edit']} onClick={() => onEdit?.(data)} />
          )}
        </h3>
        <div className={styles.form}>
          {DetailData.map((item) => (
            <div key={item.key} className={styles['form-item']}>
              <label className={styles.label}>{item.label}：</label>
              <span className={styles.value}>{data?.[item.key]}</span>
            </div>
          ))}
        </div>
        {!!dataItem.length && (
          <>
            <h3 className={styles['sub-title']}>设备运行监控</h3>
            <div className={styles.data}>
              <Tabs
                className="custom-tabs"
                activeKey={active}
                onTabClick={setActive}
                // tabBarExtraContent={<Button type="primary">刷新</Button>}
              >
                {dataItem.map((item) => (
                  <Tabs.TabPane key={item.dataItemId} tab={item.dataItemName} />
                ))}
              </Tabs>
              <DatePicker
                style={{ width: 220, marginTop: 8 }}
                value={date}
                onChange={setDate as any}
                format="YYYY年MM月DD日"
                allowClear={false}
              />
              <div className={styles.chart}>
                <MonitorChart data={chartData} name={name} />
              </div>
            </div>
          </>
        )}
      </div>
    </Drawer>
  )
}
export default Detail
