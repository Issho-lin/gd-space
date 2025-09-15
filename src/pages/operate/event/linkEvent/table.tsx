/*
 * @Author: liuyue
 * @Date:  2023-04-07 14:46:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-22 09:10:25
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, Modal, Table } from '@/components'
import { useEffect, useState } from 'react'
import { dColumns, mColumns } from './const'
import { useApi } from '@/hooks'

interface IP {
  type: string
  visible: boolean
  onCancel: () => void
  data?: any
}
const TableDetail: React.FC<IP> = ({ type, visible, onCancel, data }) => {
  const { useEventApi } = useApi('Event')
  const {
    messageTotal,
    messageList,
    setMessageList,
    fetchMessageList,
    executeTotal,
    executeList,
    setExecuteList,
    fetchExecuteList,
    messageLoading,
    executeLoading
  } = useEventApi()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    if (visible) {
      console.log(data, '--')

      if (type === 'message') {
        fetchMessageList({ ...page, projectId: data?.projectId, logId: data?.runLogId })
      } else {
        fetchExecuteList({ ...page, projectId: data?.projectId, logId: data?.runLogId })
      }
    } else {
      setMessageList([])
      setExecuteList([])
    }
  }, [
    fetchMessageList,
    fetchExecuteList,
    page,
    type,
    data,
    visible,
    setMessageList,
    setExecuteList,
  ])

  return (
    <Modal
      open={visible}
      title={type === 'message' ? '消息通知' : '设备执行'}
      width={860}
      onCancel={onCancel}
      footer={[
        <Button key="back" onClick={onCancel}>
          关闭
        </Button>,
      ]}
    >
      <Table
        columns={type === 'message' ? mColumns : dColumns}
        dataSource={type === 'message' ? messageList : executeList}
        rowKey="id"
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={type === 'message' ? messageTotal : executeTotal}
        order
        loading={type === 'message' ? messageLoading : executeLoading}
      />
    </Modal>
  )
}
export default TableDetail
