/*
 * @Author: liuyue
 * @Date: 2022-08-22 14:37:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-22 09:18:47
 * @Description: 通知模板
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, Form, FuncButton, Modal, NewTitle, Table } from '@/components'
import { useApi, useColumn, useTable } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import SearchForm from './search'
import { _columns, detailData } from './const'
import AddForm from './add'
import Main from '@/layouts/main'

const Notice: React.FC = () => {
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
    fetchWorkTemplateOption({ businessType: 2 })
  }, [fetchWorkTemplateOption])
  // 分页参数
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  useEffect(() => {
    fetchWorkOrderTemplateList({ ...page, ...filters, businessType: 2 })
  }, [fetchWorkOrderTemplateList, filters, page])

  // 查询
  const onSearch = () => {
    updateFilters()
    setPage((p: any) => ({
      ...p,
      pageNum: 1,
    }))
  }
  const [editId, setEditId] = useState()

  // 新增弹窗标识
  const [showAdd, setShowAdd] = useState(false)
  // 新增表单对象
  const [addForm] = Form.useForm()
  const [editData, setEditData] = useState<any>({})
  // 点击新增
  const onAdd = () => {
    setShowAdd(true)
  }

  //详情
  const [detailVisible, setDetailVisible] = useState(false)
  const [form] = Form.useForm()

  const onCancel = useCallback(() => {
    setDetailVisible(false)
  }, [])

  // 列表操作
  const onActions = (type: string, record: any) => {
    console.log(type, record)
    if (type === 'overview') {
      form.setFieldsValue(record)
      setDetailVisible(true)
      return
    }
    if (type === 'edit') {
      setEditId(record.id)
      addForm.setFieldsValue(record)
      setShowAdd(true)
      setEditData(record)
      return
    }
    if (type === 'delete') {
      deleteWorkOrderTemplate({ id: record.id }, () => {
        onSearch()
      })
      return
    }
  }
  // 新增编辑提交
  const onFinish = (values: any) => {
    const typeName = workTemplateOption.filter((item: any) => item?.value === values?.typeId)[0]
      ?.label

    if (editId) {
      saveWorkOrderTemplate.run({ ...values, id: editId, typeName, businessType: 2 }, () => {
        onSearch?.()
        setShowAdd(false)
        setEditId(undefined)
      })
    } else {
      saveWorkOrderTemplate.run({ ...values, typeName, businessType: 2 }, () => {
        onSearch?.()
        setShowAdd(false)
        setEditId(undefined)
      })
    }
  }

  // 列表columns
  const [columns] = useColumn({
    _columns,
    actions: ['overview', 'edit', 'delete'],
    onClick: onActions,
    fixed: 'right',
    width: 160,
  })
  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={onAdd}>
                  创建通知模板
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={filterForm} onSearch={onSearch} />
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
          setEditData({})
        }}
        form={addForm}
        onFinish={onFinish}
        workTemplateOption={workTemplateOption}
        editData={editData}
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
export default Notice
