/*
 * @Author: linqibin
 * @Date: 2023-01-05 10:32:01
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 11:42:27
 * @Description: 集成系统-智能照明-回路分组
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { NewTitle, FuncButton, Table, Button, Form, Modal } from '@/components'
import FilterForm from './filter'
import { detailData, _columns } from './const'
import { useApi, useColumn, useTable } from '@/hooks'
import AddModel from './addModel'
import { useCallback, useEffect, useState } from 'react'
import BindModel from './bindModel'
import Main from '@/layouts/main'

const LightingGroup: React.FC = () => {
  const {
    Lighting: { useLoopGroupApi },
  } = useApi('Integration')
  const {
    total,
    loopGroupList,
    fetchLoopGroupList,
    dispatchAddOrUpdateLoopGroup,
    dispatchDeleteLoopGroup,
    loading,
    confirmLoading
  } = useLoopGroupApi()

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const [showModal, setShowModal] = useState(false)
  const [addForm] = Form.useForm()

  const onFinish = useCallback(
    (values, clear) => {
      dispatchAddOrUpdateLoopGroup(values, () => {
        setShowModal(false)
        fetchLoopGroupList({ ...page, ...filters })
        clear?.()
      })
    },
    [dispatchAddOrUpdateLoopGroup, fetchLoopGroupList, filters, page],
  )

  const [edit, setEdit] = useState(false)
  const [detailVisible, setDetailVisible] = useState(false)
  const [form] = Form.useForm()

  const onDetailCancel = useCallback(() => {
    setDetailVisible(false)
  }, [])

  const [bindForm] = Form.useForm()
  const [groupId, setGroupId] = useState()
  const [showBindModal, setShowBindModal] = useState(false)

  const {
    Lighting: { useBindStrategyApi, useUnBindStrategyApi },
  } = useApi('Integration')
  const { fetchBindStrategy, loading: bindLoading } = useBindStrategyApi()
  const { fetchUnBindStrategy } = useUnBindStrategyApi()

  const onBindFinish = useCallback(
    (values) => {
      console.log(values)
      fetchBindStrategy(
        {
          ...values,
          groupId: groupId,
        },
        () => {
          fetchLoopGroupList({ ...page, ...filters })
          setShowBindModal(false)
        },
      )
    },
    [fetchBindStrategy, fetchLoopGroupList, filters, groupId, page],
  )

  useEffect(() => {
    fetchLoopGroupList({ ...page, ...filters })
  }, [fetchLoopGroupList, filters, page])

  const [modal, contextHolder] = Modal.useModal()

  const handleAction = useCallback(
    (type, record) => {
      if (type === 'bindStrategy') {
        console.log(record)

        if (record.bindStatus === 1) {
          modal.confirm({
            title: '您是否确定解绑策略?',
            className: 'confirm-modal',
            centered: true,
            onOk: async () => {
              return await fetchUnBindStrategy({ groupId: record.id }, () => {
                fetchLoopGroupList({ ...page, ...filters })
              })
            },
          })
        } else {
          setShowBindModal(true)
          setGroupId(record.id)
          bindForm.setFieldsValue(record)
        }
        return
      }
      if (type === 'detail') {
        form.setFieldsValue(record)
        setDetailVisible(true)
        return
      }
      if (type === 'editGroup') {
        setShowModal(true)
        setEdit(true)
        addForm.setFieldsValue(record)
        return
      }
      if (type === 'delete') {
        dispatchDeleteLoopGroup({ groupId: record.id }, () => {
          fetchLoopGroupList({ ...page, ...filters })
        })
      }
    },
    [addForm, bindForm, dispatchDeleteLoopGroup, fetchLoopGroupList, fetchUnBindStrategy, filters, form, modal, page],
  )

  const [columns] = useColumn({
    _columns,
    actions: ['detail', 'bindStrategy', 'editGroup', 'delete'],
    fixed: 'right',
    width: 160,
    onClick: handleAction,
  })

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button
                  type="primary"
                  icon="add"
                  onClick={() => {
                    setShowModal(true)
                  }}
                >
                  新增分组
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={onSearch} projectOptions={projectOptions} />
      </NewTitle>
      <Table
        order
        rowKey="id"
        columns={columns}
        dataSource={loopGroupList}
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
      <AddModel
        showModal={showModal}
        form={addForm}
        onFinish={onFinish}
        onCancel={() => {
          setShowModal(false)
          addForm?.resetFields()
          setEdit(false)
        }}
        onOk={() => {
          addForm.submit()
        }}
        edit={edit}
        projectOptions={projectOptions}
        confirmLoading={confirmLoading}
      />

      <BindModel
        showModal={showBindModal}
        form={bindForm}
        onFinish={onBindFinish}
        groupId={groupId}
        onCancel={() => {
          setShowBindModal(false)
          bindForm?.resetFields()
        }}
        onOk={() => {
          bindForm.submit()
        }}
        confirmLoading={bindLoading}
      />

      <Modal
        open={detailVisible}
        title="详情"
        width={460}
        onCancel={onDetailCancel}
        footer={[
          <Button key="back" onClick={onDetailCancel}>
            关闭
          </Button>,
        ]}
      >
        <Form
          form={form}
          data={detailData}
          layout={{
            labelCol: { span: 7 },
            wrapperCol: { span: 17 },
          }}
        />
      </Modal>
      {contextHolder}
    </Main>
  )
}
export default LightingGroup
