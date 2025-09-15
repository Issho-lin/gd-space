/*
 * @Author: linqibin
 * @Date: 2021-12-07 14:49:54
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-01 16:30:43
 * @Description: 操作日志
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useCallback, useState } from 'react'
import { Button, Form, Table, Query, ButtonSeries, Modal, NewTitle } from '@/components'
import { filterFormData, _columns, formData } from './const'
import { useApi, useColumn } from '@/hooks'
import dayjs from 'dayjs'
import { JsonFormat } from '@/utils/format'
import Main from '@/layouts/main'

const Log: React.FC = () => {
  const { useLogApi } = useApi('Log')
  const { fetchLogList, total, logList, loading } = useLogApi()

  const [filters, setFilters] = useState<{ time?: any[] }>({})
  const [showModal, setShowModal] = useState(false)
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [form] = Form.useForm()
  const [detailForm] = Form.useForm()
  // 获取列表
  const fetchList = useCallback(() => {
    let startDt, endDt
    if (filters.time) {
      ;[startDt, endDt] = filters.time.map((item) => dayjs(item).format('YYYY-MM-DD'))
    }
    fetchLogList({
      ...page,
      ...filters,
      time: undefined,
      startDt,
      endDt,
    })
  }, [fetchLogList, page, filters])
  // 条件查询
  const onFilterFinish = useCallback(() => {
    const values = form.getFieldsValue()
    setFilters(values)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [form])
  // 详情
  const handleDetail = useCallback(
    (record) => {
      setShowModal(true)
      detailForm.setFieldsValue({
        request: JsonFormat(record.request),
        response: JsonFormat(record.response),
      })
    },
    [detailForm],
  )
  // 表格操作
  const handleTableAction = useCallback(
    (type, record) => {
      switch (type) {
        case 'detail':
          handleDetail(record)
          break

        default:
          break
      }
    },
    [handleDetail],
  )
  // 表格操作栏
  const [columns] = useColumn({
    _columns,
    actions: ['detail'],
    onClick: handleTableAction,
  })

  useEffect(() => {
    fetchList()
  }, [fetchList])
  return (
    <Main>
      <NewTitle>
        <Form form={form} data={filterFormData} layoutMode="inline" width="100%">
          <Form.Item name="searchKey">
            <Query placeholder="输入模块、操作人" style={{ width: 220 }} />
          </Form.Item>
        </Form>
        <ButtonSeries>
          <Button type="primary" icon="search" onClick={onFilterFinish} style={{ marginRight: 0 }}>
            查询
          </Button>
        </ButtonSeries>
      </NewTitle>
      <Table
        columns={columns}
        dataSource={logList}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
      <Modal
        open={showModal}
        title="详情"
        width={650}
        footer={null}
        onCancel={() => {
          setShowModal(false)
        }}
      >
        <Form
          form={detailForm}
          data={formData}
          layout={{ labelCol: { span: 4 }, wrapperCol: { span: 18 } }}
        />
      </Modal>
    </Main>
  )
}
export default Log
