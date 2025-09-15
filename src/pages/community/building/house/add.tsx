/*
 * @Author: linqibin
 * @Date: 2022-05-19 08:42:40
 * @LastEditors: linqibin
 * @LastEditTime: 2022-05-30 19:54:20
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Modal, Table } from '@/components'
import { allColumns } from './const'
import { useApi } from '@/hooks'
import React, { useCallback, useEffect, useState } from 'react'
import { message } from 'antd'

type RowType = {
  deviceId: string
  deviceName: string
}

type PropsType = {
  visible: boolean
  onCancel?: () => void
  projectId?: number
  onChange?: () => void
  onFinish?: (row?: RowType) => void
}

const Add: React.FC<PropsType> = ({ visible, onCancel, projectId, onFinish }) => {
  const { useBuildingDeviceApi } = useApi('BuildingDevice')
  const { fetchBuildingDeviceAll, deviceAll } = useBuildingDeviceApi()

  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])
  const [selectedRow, setSelectedRow] = useState<RowType>()

  const onChange = useCallback((keys, rows) => {
    console.log(keys, rows)
    setSelectedRowKeys(keys)
    setSelectedRow({
      deviceId: rows[0]?.deviceId,
      deviceName: rows[0]?.deviceName,
    })
  }, [])

  const onSubmit = useCallback(() => {
    if (!selectedRow) {
      message.info('请选择要添加的设备')
      return
    }
    onFinish?.(selectedRow)
  }, [onFinish, selectedRow])

  useEffect(() => {
    if (visible && projectId) {
      fetchBuildingDeviceAll({
        projectId,
      })
    } else {
      setSelectedRow(undefined)
      setSelectedRowKeys([])
    }
  }, [fetchBuildingDeviceAll, projectId, visible])

  return (
    <Modal visible={visible} title="添加监测设备" width={884} onCancel={onCancel} onOk={onSubmit}>
      <Table
        rowKey="id"
        columns={allColumns}
        dataSource={deviceAll}
        pagination={false}
        rowSelection={{
          type: 'radio',
          onChange: onChange,
          selectedRowKeys,
        }}
      />
    </Modal>
  )
}
export default Add
