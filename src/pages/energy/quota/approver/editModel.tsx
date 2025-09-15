/*
 * @Author: linqibin
 * @Date: 2024-01-23 16:38:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-07 10:50:09
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { RadioChangeEvent } from 'antd'
import { Radio, Space } from 'antd'
import { useCallback, useEffect, useMemo, useState } from 'react'
import styles from './edit.module.less'
import { useApi } from '@/hooks'
import PersonSelect from '@/pages/facility/components/PersonSelect'

const EditModel: React.FC<{
  visible: boolean
  onCancel: () => void
  editId?: number
  projectId?: number
  fetchList: () => void
}> = ({ visible, onCancel, editId, fetchList, projectId }) => {
  const { useApproverApi } = useApi('EnergyApprover')
  const { getHandler, handlerList, setHandler, confirmLoading } = useApproverApi()

  //处理方式
  const [type, setType] = useState(1)

  const onTypeChange = (e: RadioChangeEvent) => {
    console.log('radio checked', e.target.value)
    setType(e.target.value)
  }

  //默认值
  useEffect(() => {
    if (visible && editId && projectId) {
      getHandler({ setId: editId, projectId })
    }
  }, [editId, getHandler, projectId, visible])

  useEffect(() => {
    setType(handlerList?.[0]?.handlingMethod ?? 1)
  }, [handlerList])

  const onOk = useCallback(
    (data) => {
      console.log(data)
      if (!editId) return
      const employees = data.filter((item) => item.type === 'employee')
      const roles = data.filter((item) => item.type === 'role')
      setHandler(
        [
          ...employees.map((item) => ({
            approverDimension: 1,
            employeeId: item.id,
            employeeName: item.name,
            handlingMethod: type,
            setId: editId,
            projectId,
          })),
          ...roles.map((item) => ({
            approverDimension: 2,
            postId: item.id,
            postName: item.name,
            handlingMethod: type,
            setId: editId,
            projectId,
          })),
        ],
        () => {
          fetchList()
          onCancel()
        },
      )
    },
    [editId, fetchList, onCancel, projectId, setHandler, type],
  )

  const selectedData = useMemo(() => {
    return handlerList?.map((item) => ({
      key: item.employeeId ? `employee_${item.employeeId}` : `role_${item.postId}`,
      id: item.employeeId ?? item.postId,
      name: item.employeeName ?? item.postName,
      type: item.employeeId ? 'employee' : ('role' as any),
    }))
  }, [handlerList])

  return (
    <PersonSelect
      visible={visible}
      title="选择审批人"
      selectedList={selectedData}
      onCancel={onCancel}
      onSubmit={onOk}
      confirmLoading={confirmLoading}
    >
      <div className={styles.type}>
        <div className={styles.title}>*多人处理时的方式</div>
        <Radio.Group onChange={onTypeChange} value={type}>
          <Space direction="vertical">
            <Radio value={1}>或审 多人中的一个人处理后流转下个节点</Radio>
            <Radio value={2}>会审 全部人员处理后流转下个节点</Radio>
          </Space>
        </Radio.Group>
      </div>
    </PersonSelect>
  )
}
export default EditModel
