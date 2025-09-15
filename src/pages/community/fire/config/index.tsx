/*
 * @Author: linqibin
 * @Date: 2022-12-20 08:49:53
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-01 16:01:17
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { NewTitle, FuncButton, Button, Table, Form } from '@/components'
import { useColumn, useApi } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import { _columns } from './const'
import OperationForm from './form'
import type { FireProjectType } from '@/api/community/fire/config'
import Main from '@/layouts/main'

const FireConfig: React.FC = () => {
  const [form] = Form.useForm()

  const [visible, setVisible] = useState(false)

  const { useFireConfigApi } = useApi('FireConfig')
  const {
    fetchFireProjectList,
    total,
    projectList,
    dispatchAddFireProject,
    dispatchUpdateFireProject,
    loading,
    addLoading,
    updateLoading,
  } = useFireConfigApi()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    fetchFireProjectList({
      ...page,
    })
  }, [fetchFireProjectList, page])

  const [id, setId] = useState(0)

  const handleAdd = useCallback(() => {
    setVisible(true)
    setId(0)
    form.resetFields()
  }, [form])

  const handleEdit = useCallback(
    (record: FireProjectType) => {
      setVisible(true)
      setId(record.id)
      form.setFieldsValue({
        projectId: record.projectId,
        supplierId: record.supplierId,
        relatedId: record.relatedId,
        ownerName: record.ownerName,
        supplierName: record.supplierName,
      })
    },
    [form],
  )

  const handleDelete = useCallback(
    (record: FireProjectType) => {
      dispatchUpdateFireProject(
        {
          id: record.id,
          relatedId: record.relatedId,
          ownerName: record.ownerName,
          deleteFlag: 1,
        },
        () => {
          setPage((p) => ({
            ...p,
            pageNum: projectList.length === 1 && p.pageNum > 1 ? p.pageNum - 1 : p.pageNum,
          }))
        },
      )
    },
    [dispatchUpdateFireProject, projectList.length],
  )

  const handleAction = useCallback(
    (type: string, record: FireProjectType) => {
      switch (type) {
        case 'edit':
          handleEdit(record)
          break
        case 'delete':
          handleDelete(record)
          break
        default:
          break
      }
    },
    [handleDelete, handleEdit],
  )

  const [columns] = useColumn({
    _columns,
    actions: ['edit', 'delete'],
    onClick: handleAction,
    fixed: 'right',
  })

  const onSuccess = useCallback(() => {
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
    setVisible(false)
  }, [])

  const onConfirm = useCallback(
    (values) => {
      if (!id) {
        dispatchAddFireProject(values, onSuccess)
      } else {
        dispatchUpdateFireProject(
          {
            id,
            relatedId: values.relatedId,
            ownerName: values.ownerName,
          },
          onSuccess,
        )
      }
    },
    [dispatchAddFireProject, dispatchUpdateFireProject, id, onSuccess],
  )

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={handleAdd}>
                  新增项目配置
                </Button>
              ),
            }}
          />
        }
      />
      <Table
        rowKey="id"
        columns={columns}
        dataSource={projectList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
      <OperationForm
        form={form}
        visible={visible}
        onConfirm={onConfirm}
        onCancel={() => setVisible(false)}
        isEdit={!!id}
        confirmLoading={addLoading || updateLoading}
      />
    </Main>
  )
}
export default FireConfig
