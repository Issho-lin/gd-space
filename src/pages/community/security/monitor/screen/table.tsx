/*
 * @Author: linqibin
 * @Date: 2022-04-20 16:15:53
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-09 08:36:03
 * @Description: 设备资源列表
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useMemo, useState } from 'react'
import { Search, Table } from '@/components'
import { Modal } from 'antd'
import { TableColumns } from './const'
import styles from './table.module.less'
import type { DeviceType } from '@/api/community/security/monitor'

type PropsType = {
  visible: boolean
  onCancel?: () => void
  onRowClick?: (data: DeviceType) => void
  deviceList: any[]
  projectName?: string
  getContainer?: () => HTMLElement
}

const DeviceTable: React.FC<PropsType> = ({
  visible,
  onCancel,
  onRowClick,
  deviceList,
  projectName,
  getContainer,
}) => {
  const [searchKey, setSearchKey] = useState('')
  const [value, setValue] = useState('')
  const [pageNum, setPageNum] = useState(1)

  const dataSource = useMemo(() => {
    const list = deviceList.map((item) => ({
      ...item,
      projectName,
    }))
    if (searchKey) {
      return list.filter((item) => item.deviceName.includes(searchKey))
    }
    return list
  }, [deviceList, projectName, searchKey])

  useEffect(() => {
    if (!visible) {
      setPageNum(1)
      setSearchKey('')
      setValue('')
    }
  }, [visible])

  return (
    <Modal
      open={visible}
      footer={null}
      width={900}
      onCancel={onCancel}
      maskClosable={false}
      title={
        <div className={styles.title}>
          <span>选择视频</span>
          <Search
            placeholder="设备名称"
            onSearch={setSearchKey}
            onChange={(e) => setValue(e.target.value)}
            value={value}
            style={{ width: 184, marginBottom: 4 }}
          />
        </div>
      }
      forceRender={false}
      getContainer={getContainer}
    >
      <Table
        rowKey="devId"
        columns={TableColumns}
        dataSource={dataSource}
        current={pageNum}
        pageSize={10}
        onChange={setPageNum as any}
        onRow={(record: DeviceType) => {
          return {
            onClick: () => onRowClick?.(record),
          }
        }}
        scrollX="max-content"
      />
    </Modal>
  )
}
export default DeviceTable
