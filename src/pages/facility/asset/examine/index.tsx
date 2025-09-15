/*
 * @Author: liuyue
 * @Date: 2023-06-12 15:16:28
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 09:52:50
 * @Description: 审批人设置
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Table, Title } from '@/components'
import { useCallback, useEffect, useState } from 'react'
import { defaultColumns } from './const'
import { useApi, useColumn } from '@/hooks'
import EditModel from './editModel'
import Main from '@/layouts/main'

const Examine: React.FC = () => {
  const {
    AssetExamine: { useExamine },
  } = useApi('Facility')
  const { examineList, total, fetchPostEmployeeList, EnableExamine, loading } = useExamine()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const fetchList = useCallback(() => {
    fetchPostEmployeeList({ ...page })
  }, [fetchPostEmployeeList, page])

  useEffect(() => {
    fetchList()
  }, [fetchList, fetchPostEmployeeList, page])

  const [visible, setVisible] = useState(false)
  const [id, setId] = useState('')

  const onCancel = useCallback(() => {
    setVisible(false)
    setId('')
  }, [])

  const handleAction = useCallback((type: string, record: any) => {
    if (type === 'edit') {
      console.log(record)
      setVisible(true)
      setId(record.id)
      return
    }
  }, [])

  // 启用/禁用开关
  const onUpChange = useCallback(
    (record: any, checked) => {
      EnableExamine.run({ id: record.id, status: checked ? 1 : 0 }, () => {
        fetchPostEmployeeList({ ...page })
      })
    },
    [EnableExamine, fetchPostEmployeeList, page],
  )

  const defaultColumn = defaultColumns(onUpChange)

  const [columns] = useColumn({
    _columns: defaultColumn,
    actions: ['edit'],
    fixed: 'right',
    onClick: handleAction,
    width: 100,
    disabled: (type, record: any) => {
      //开启了不能编辑
      return type === 'edit' && record.status === '1'
    },
  })

  return (
    <Main>
      <Title nameOnly={true} />
      <Table
        columns={columns}
        dataSource={examineList}
        rowKey="id"
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        order
        loading={loading || EnableExamine.loading}
      />

      <EditModel visible={visible} onCancel={onCancel} editId={id} fetchList={fetchList} />
    </Main>
  )
}

export default Examine
