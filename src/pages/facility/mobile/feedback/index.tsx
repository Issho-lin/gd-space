/*
 * @Author: linqibin
 * @Date: 2023-09-20 17:42:45
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-27 14:32:42
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import {
  Button,
  ButtonSeries,
  Form,
  FuncButton,
  Modal,
  NewTitle,
  Table,
  UploadPicture,
} from '@/components'
import { useApi, useColumn } from '@/hooks'
import { Input } from 'antd'
import { useEffect, useReducer, useState } from 'react'
import { _columns } from './const'
import Main from '@/layouts/main'

const Feedback: React.FC = () => {
  const {
    MobileFeedback: { useAppFeedbackApi },
  } = useApi('Facility')
  const {
    getFeedbackPages,
    total,
    loading,
    feedbackList,
    deleteFeedback,
    addFeedback,
    exportFeedback,
  } = useAppFeedbackApi()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [searchForm] = Form.useForm()
  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }

  const onReset = () => {
    searchForm.resetFields()
    onSearch()
  }

  useEffect(() => {
    getFeedbackPages({
      ...queryParams,
      ...page,
    })
  }, [getFeedbackPages, page, queryParams])

  const [visible, setVisible] = useState(false)
  const [form] = Form.useForm()

  const onExport = () => {
    exportFeedback.run()
  }

  const onFunction = (type: string) => {
    if (type === 'add') {
      setVisible(true)
      form.resetFields()
    } else if (type === 'export') {
      onExport()
    }
  }

  const onAction = (type: string, record: (typeof feedbackList)[0]) => {
    if (type === 'delete') {
      deleteFeedback(
        {
          id: record.id,
        },
        () => {
          if (page.pageNum > 1 && feedbackList.length === 1) {
            setPage((p) => ({
              ...p,
              pageNum: p.pageNum - 1,
            }))
          } else {
            setPage((p) => ({ ...p }))
          }
        },
      )
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['delete'],
    fixed: 'right',
    width: 100,
    onClick: onAction,
  })

  const onFinish = (value: any) => {
    console.log(value)
    addFeedback.run(value, () => {
      setVisible(false)
      setPage((p) => ({
        ...p,
        pageNum: 1,
      }))
    })
  }
  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add', 'export']}
            onClick={onFunction}
            render={{
              export: (
                <Button
                  type="primary"
                  icon="export"
                  onClick={onExport}
                  loading={exportFeedback.loading}
                >
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <Form form={searchForm} layoutMode="inline">
          <Form.Item name="content">
            <Input style={{ width: 280 }} placeholder="输入意见内容" />
          </Form.Item>
          <ButtonSeries>
            <Button type="primary" icon="search" onClick={onSearch}>
              查询
            </Button>
            <Button onClick={onReset}>重置</Button>
          </ButtonSeries>
        </Form>
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={feedbackList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
      <Modal
        title="添加反馈意见"
        open={visible}
        onCancel={() => setVisible(false)}
        onOk={() => form.submit()}
        confirmLoading={addFeedback.loading}
      >
        <Form
          form={form}
          onFinish={onFinish}
          layout={{ labelCol: { span: 6 }, wrapperCol: { span: 16 } }}
        >
          <Form.Item label="反馈意见" name="content" rules={[{ required: true }]}>
            <Input.TextArea rows={6} placeholder="请输入反馈意见" />
          </Form.Item>
          <Form.Item label="图片" name="filePaths">
            <UploadPicture maxCount={5} />
          </Form.Item>
          <Form.Item label="姓名" name="username" rules={[{ required: true }]}>
            <Input placeholder="请输入姓名" />
          </Form.Item>
          <Form.Item label="联系电话" name="contact" rules={[{ required: true }]}>
            <Input placeholder="请输入联系电话" />
          </Form.Item>
          <Form.Item label="部门" name="orgName" rules={[{ required: true }]}>
            <Input placeholder="请输入部门" />
          </Form.Item>
        </Form>
      </Modal>
    </Main>
  )
}
export default Feedback
