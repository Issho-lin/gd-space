/*
 * @Author: linqibin
 * @Date: 2024-11-11 14:45:04
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-13 18:03:42
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import { FuncButton, Modal, NewTitle, Select, Table } from '@components'
import SearchForm from './search'
import { Form, Input } from 'antd'
import { useEffect, useReducer, useState } from 'react'
import { useApi, useColumn } from '@hooks'
import { _columns, STADIUM_CATEGORY_TYPE_OPTIONS } from './const'
import { Regs } from '@/utils/check'

const StadiumCategory: React.FC = () => {
  const {
    ZoneStadium: { useStadiumCategoryApi },
  } = useApi('Zone')
  const {
    getStadiumCategory,
    records,
    loading,
    addStadiumCategory,
    addLoading,
    updateStadiumCategory,
    updateLoading,
    deleteStadiumCategory,
  } = useStadiumCategoryApi()

  const [searchForm] = Form.useForm()
  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  const onSearch = () => {
    getQueryParams()
  }

  useEffect(() => {
    getStadiumCategory({ ...queryParams })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryParams])

  const [visible, setVisible] = useState(false)
  const [categoryId, setCategoryId] = useState<number>()
  const [form] = Form.useForm()

  const onAdd = () => {
    setVisible(true)
    setCategoryId(undefined)
  }

  const onEdit = (item: (typeof records)[0]) => {
    console.log(item)
    setVisible(true)
    setCategoryId(item.categoryId)
    form.setFieldsValue({
      categoryType: item.categoryType,
      categoryName: item.categoryName,
      categoryDesc: item.categoryDesc,
    })
  }

  const onDelete = async (item: (typeof records)[0]) => {
    const code = await deleteStadiumCategory({ categoryId: item.categoryId })
    if (code === 200) {
      getQueryParams()
    }
  }

  const onActions = (actionType: string, record: (typeof records)[0]) => {
    if (actionType === 'edit') {
      onEdit(record)
    } else if (actionType === 'delete') {
      onDelete(record)
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['edit', 'delete'],
    width: 140,
    fixed: 'right',
    onClick: onActions,
  })

  const onFinish = (values: any) => {
    console.log(values)
    if (categoryId) {
      updateStadiumCategory(
        {
          ...values,
          categoryId,
        },
        () => {
          getQueryParams()
          setVisible(false)
        },
      )
    } else {
      addStadiumCategory(values, () => {
        getQueryParams()
        setVisible(false)
      })
    }
  }

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  return (
    <Main>
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={onAdd} />}>
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        rowKey="categoryId"
        order
        columns={columns}
        dataSource={records}
        pagination={false}
        loading={loading}
        scrollY="calc(100vh - 300px)"
      />
      <Modal
        title={`${categoryId ? '编辑' : '新增'}场馆项目`}
        open={visible}
        onCancel={() => setVisible(false)}
        onOk={() => form.submit()}
        confirmLoading={addLoading || updateLoading}
      >
        <Form form={form} labelCol={{ span: 7 }} wrapperCol={{ span: 14 }} onFinish={onFinish}>
          <Form.Item
            label="场馆项目类型"
            name="categoryType"
            rules={[{ required: true, message: '请选择场馆项目类型' }]}
          >
            <Select options={STADIUM_CATEGORY_TYPE_OPTIONS} disabled={!!categoryId} />
          </Form.Item>
          <Form.Item
            label="场馆项目名称"
            name="categoryName"
            rules={[{ required: true }, { pattern: /^\S*$/, message: '不能包含空格' }]}
          >
            <Input maxLength={20} showCount />
          </Form.Item>
          <Form.Item label="备注" name="categoryDesc">
            <Input.TextArea rows={4} maxLength={100} showCount />
          </Form.Item>
        </Form>
      </Modal>
    </Main>
  )
}
export default StadiumCategory
