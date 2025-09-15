/*
 * @Author: linqibin
 * @Date: 2024-01-23 16:38:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-28 17:38:47
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { UserSelect, Modal } from '@/components'
import type { RadioChangeEvent } from 'antd'
import { Radio, Space } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import styles from './edit.module.less'
import { useApi } from '@/hooks'

const EditModel: React.FC<{
  visible: boolean
  onCancel: () => void
  editId: string
  fetchList: () => void
}> = ({ visible, onCancel, editId, fetchList }) => {
  const {
    AssetExamine: { useExamine },
  } = useApi('Facility')
  const { EditExamine, assetApprover, fetchAssetApprover } = useExamine()

  const [employees, setEmployees] = useState<any[]>([])
  const [roles, setRoles] = useState<any[]>([])
  const [userSelectVisible, setUserSelectVisible] = useState(false)

  //处理方式
  const [type, setType] = useState(1)

  const onTypeChange = (e: RadioChangeEvent) => {
    console.log('radio checked', e.target.value)
    setType(e.target.value)
  }

  //默认值
  useEffect(() => {
    if (visible) {
      fetchAssetApprover({ id: editId })
    }
  }, [editId, fetchAssetApprover, visible])

  useEffect(() => {
    setType(assetApprover?.handlingMethod || '')
  }, [assetApprover?.handlingMethod])

  const onOk = useCallback(() => {
    EditExamine.run(
      {
        id: editId,
        handlingMethod: type,
        employees: employees,
        roles: roles,
      },
      () => {
        fetchList()
        onCancel()
      },
    )
  }, [EditExamine, editId, employees, fetchList, onCancel, roles, type])

  const fetchUserOrRole = useCallback((v) => {
    setEmployees(v?.employees)
    setRoles(v?.roles)
  }, [])

  useEffect(() => {
    setUserSelectVisible(visible)
  }, [visible])

  return (
    <Modal
      open={visible}
      title="选择审批人"
      width={1000}
      onCancel={onCancel}
      onOk={onOk}
      confirmLoading={EditExamine.loading}
    >
      {/* <div className={styles.title}>*选择审批人</div> */}

      <UserSelect
        visible={userSelectVisible}
        selectedData={assetApprover}
        postInfo={fetchUserOrRole}
      />

      <div className={styles.type}>
        <div className={styles.title}>*多人处理时的方式</div>
        <Radio.Group onChange={onTypeChange} value={type}>
          <Space direction="vertical">
            <Radio value={1}>或审 多人中的一个人处理后流转下个节点</Radio>
            <Radio value={2}>会审 全部人员处理后流转下个节点</Radio>
          </Space>
        </Radio.Group>
      </div>
    </Modal>
  )
}
export default EditModel
