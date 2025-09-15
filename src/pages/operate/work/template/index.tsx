/*
 * @Author: liuyue
 * @Date: 2022-08-22 14:37:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 17:14:13
 * @Description: 工单模板
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, FuncButton, Modal, NewTitle, Table } from '@/components'
import { useCallback, useEffect, useState } from 'react'
import { useApi, useColumn, useTable } from '@/hooks'
import { detailData, _columns } from './const'
import { Input } from 'antd'
import AddForm from './add'
import Main from '@/layouts/main'

const WorkTemplate: React.FC = () => {
  const { useWorkOrderTemplateApi } = useApi('Work')
  const {
    total,
    loading,
    workOrderTemplateList,
    fetchWorkOrderTemplateList,
    saveWorkOrderTemplate,
    deleteWorkOrderTemplate,
    workTemplateOption,
    fetchWorkTemplateOption,
  } = useWorkOrderTemplateApi()

  useEffect(() => {
    fetchWorkTemplateOption({ businessType: 1 })
  }, [fetchWorkTemplateOption])

  //创建
  const [addForm] = Form.useForm()
  const [showAdd, setShowAdd] = useState(false)

  const onAdd = () => {
    setShowAdd(true)
  }

  const [editId, setEditId] = useState()

  //详情
  const [detailVisible, setDetailVisible] = useState(false)
  const [form] = Form.useForm()

  const onCancel = useCallback(() => {
    setDetailVisible(false)
  }, [])

  //列表
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  useEffect(() => {
    fetchWorkOrderTemplateList({ ...page, ...filters, businessType: 1 })
  }, [fetchWorkOrderTemplateList, filters, page])

  const handleAction = useCallback(
    (type, record) => {
      if (type === 'overview') {
        form.setFieldsValue(record)
        setDetailVisible(true)
        return
      }
      if (type === 'edit') {
        setEditId(record.id)
        addForm.setFieldsValue(record)
        setShowAdd(true)
        return
      }
      if (type === 'delete') {
        deleteWorkOrderTemplate({ id: record.id }, () => {
          onSearch()
        })
        return
      }
    },
    [addForm, deleteWorkOrderTemplate, form, onSearch],
  )

  const [columns] = useColumn({
    _columns,
    actions: ['overview', 'edit', 'delete'],
    fixed: 'right',
    onClick: handleAction,
    width: 110,
  })

  const handleReset = () => {
    filterForm.resetFields()
    onSearch?.()
  }

  // 新增编辑提交
  const onFinish = useCallback(
    (values) => {
      const typeName = workTemplateOption.filter((item: any) => item?.value === values?.typeId)[0]
        ?.label

      if (editId) {
        saveWorkOrderTemplate.run({ ...values, id: editId, typeName, businessType: 1 }, () => {
          // onSearch?.()
          setPage((p) => ({ ...p }))
          setShowAdd(false)
          setEditId(undefined)
        })
      } else {
        saveWorkOrderTemplate.run({ ...values, typeName, businessType: 1 }, () => {
          // onSearch?.()
          setPage({ pageNum: 1 })
          setShowAdd(false)
          setEditId(undefined)
        })
      }
    },
    [editId, saveWorkOrderTemplate, setPage, workTemplateOption],
  )

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={onAdd}>
                  创建工单模板
                </Button>
              ),
            }}
          />
        }
      >
        <Form layoutMode="inline" form={filterForm}>
          <Form.Item name="tempName">
            <Input placeholder="输入工单模板名称查询" style={{ width: 190 }} />
          </Form.Item>
        </Form>
        <ButtonSeries>
          <Button type="primary" icon="search" onClick={onSearch}>
            搜索
          </Button>
          <Button onClick={handleReset}>重置</Button>
        </ButtonSeries>
      </NewTitle>
      <Table
        columns={columns}
        dataSource={workOrderTemplateList}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        order
        loading={loading}
      />
      <AddForm
        visible={showAdd}
        onCancel={() => {
          setShowAdd(false)
          setEditId(undefined)
        }}
        form={addForm}
        onFinish={onFinish}
        workTemplateOption={workTemplateOption}
        confirmLoading={saveWorkOrderTemplate.loading}
      />

      <Modal
        open={detailVisible}
        title="详情"
        width={460}
        onCancel={onCancel}
        footer={[
          <Button key="back" onClick={onCancel}>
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
    </Main>
  )
}
export default WorkTemplate
