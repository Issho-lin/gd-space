/*
 * @Author: liuyue
 * @Date: 2023-06-12 15:16:28
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-17 11:53:42
 * @Description: 审批人设置
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Table } from '@/components'
import { useCallback, useEffect, useState } from 'react'
import { defaultColumns } from './const'
import { useApi, useColumn } from '@/hooks'
import EditModel from './editModel'
import Main from '@/layouts/main'
import ProjectSelect from '../../common/project'

const Examine: React.FC = () => {
  const { useApproverApi } = useApi('EnergyApprover')
  const { getApproverPages, approverPages, pageLoading, updateStatus, updateLoading } =
    useApproverApi()

  const [projectId, setProjectId] = useState<number>()

  const fetchList = useCallback(() => {
    if (!projectId) return
    // fetchPostEmployeeList({ ...page })
    getApproverPages({ projectId })
  }, [getApproverPages, projectId])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const [visible, setVisible] = useState(false)
  const [id, setId] = useState<number>()

  const onCancel = useCallback(() => {
    setVisible(false)
    setId(undefined)
  }, [])

  const handleAction = useCallback((type: string, record: any) => {
    if (type === 'edit') {
      console.log(record)
      setVisible(true)
      setId(record.setId)
      return
    }
  }, [])

  // 启用/禁用开关
  const onUpChange = useCallback(
    (record: any, checked) => {
      updateStatus({ setId: record.setId, enableStatus: +checked }, () => {
        fetchList()
      })
    },
    [fetchList, updateStatus],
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
      <ProjectSelect value={projectId} onChange={setProjectId} />
      <Table
        columns={columns}
        dataSource={approverPages}
        rowKey="setId"
        pagination={false}
        order
        loading={pageLoading || updateLoading}
      />

      <EditModel
        visible={visible}
        onCancel={onCancel}
        editId={id}
        projectId={projectId}
        fetchList={fetchList}
      />
    </Main>
  )
}

export default Examine
