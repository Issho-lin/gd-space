/*
 * @Author: linqibin
 * @Date: 2022-12-22 10:39:32
 * @LastEditors: linqibin
 * @LastEditTime: 2022-12-22 11:34:12
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Drawer, SubTitle, Table } from '@/components'
import { useApi } from '@/hooks'
import { useEffect, useState } from 'react'
import { warningColumns } from './const'
import type { DeviceWarningType, WarningParams } from '@/api/community/fire/device'

interface IP {
  visible: boolean
  onClose: () => void
  params?: WarningParams
}

const Warning: React.FC<IP> = ({ visible, onClose, params }) => {
  const { useFireWarningApi } = useApi('FireDevice')
  const { fetchDeviceWarning, warningList, warningTotal } = useFireWarningApi()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    if (visible && params) {
      fetchDeviceWarning({
        ...params,
        ...page,
      })
    }
  }, [fetchDeviceWarning, page, params, visible])

  useEffect(() => {
    if (!visible) {
      setPage((p) => ({ ...p, pageNum: 1 }))
    }
  }, [visible])
  return (
    <Drawer visible={visible} width={830} onClose={onClose} title="返回">
      <SubTitle style={{ marginTop: 62, marginBottom: 20 }}>预警记录</SubTitle>
      <Table
        total={warningTotal}
        dataSource={warningList}
        columns={warningColumns}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        rowKey={(row: DeviceWarningType) => row.deviceId + row.createTime}
      />
    </Drawer>
  )
}
export default Warning
