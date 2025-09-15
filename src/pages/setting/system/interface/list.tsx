/*
 * @Author: linqibin
 * @Date: 2021-12-21 16:48:00
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-28 17:24:36
 * @Description: 接口监控-列表
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import { Button, Table, Form, Title, Query, FuncButton } from '@/components'
import { _columns, formData } from './const'
import { useApi, useColumn } from '@/hooks'
import { message, Modal } from 'antd'

const InterfaceList: React.FC<{
  handleException: (record: { serviceName: string }) => void
}> = ({ handleException }) => {
  const { useInterfaceApi } = useApi('Interface')
  const { fetchInterfaceList, total, interfaceList, dispatchTestInterface } = useInterfaceApi()

  const [filters, setFilters] = useState({})
  const [showModal, setShowModal] = useState(false)
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([])
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [form] = Form.useForm()
  const [filterForm] = Form.useForm()
  // 获取列表
  const fetchList = useCallback(() => {
    fetchInterfaceList.run({
      ...page,
      ...filters,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, filters])

  const [isBatch, setIsBatch] = useState(false)
  // 测试
  const handleTest = useCallback(
    (record) => {
      setIsBatch(false)
      dispatchTestInterface.run(
        {
          serviceIds: [record.id],
        },
        fetchList,
      )
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [fetchList],
  )
  // 一键测试
  const handleBatchTest = useCallback(() => {
    if (!selectedKeys.length) {
      message.info('请选择要操作的数据')
      return
    }
    setIsBatch(true)
    dispatchTestInterface.run(
      {
        serviceIds: selectedKeys,
      },
      fetchList,
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchList, selectedKeys])
  // 表格操作
  const handleTableAction = useCallback(
    (type, record) => {
      switch (type) {
        case 'test':
          handleTest(record)
          break
        case 'exception':
          handleException(record)
          break

        default:
          break
      }
    },
    [handleException, handleTest],
  )
  // 表格操作栏
  const [columns] = useColumn({
    _columns,
    width: 160,
    actions: ['test', 'exception'],
    onClick: handleTableAction,
    renderCustom: {
      exception: (record: any) => {
        if (record?.errorTotal > 0) {
          return <a>查看异常</a>
        }
        return null
      },
    },
  })
  // 条件查询
  const onFilterFinish = useCallback(() => {
    const values = filterForm.getFieldsValue()
    setFilters(values)
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [filterForm])

  useEffect(() => {
    fetchList()
  }, [fetchList])
  return (
    <>
      <Title>
        <Form form={filterForm} layoutMode="inline" width="100%">
          <Form.Item name="searchKey">
            <Query placeholder="输入接口名称或API地址查询" />
          </Form.Item>
        </Form>
        <FuncButton
          code={['batchTest']}
          render={{
            batchTest: (
              <Button
                type="primary"
                icon="test"
                onClick={handleBatchTest}
                loading={isBatch && dispatchTestInterface.loading}
              >
                一键测试
              </Button>
            ),
          }}
        >
          <Button type="primary" icon="search" onClick={onFilterFinish}>
            查询
          </Button>
        </FuncButton>
      </Title>
      <Table
        columns={columns}
        dataSource={interfaceList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        onSelect={setSelectedKeys}
        selectedRowKeys={selectedKeys}
        loading={fetchInterfaceList.loading}
      />
      <Modal
        open={showModal}
        onCancel={() => {
          setShowModal(false)
        }}
        width={520}
        title="查看异常"
      >
        <Form
          form={form}
          data={formData}
          width={470}
          layout={{ labelCol: { span: 5 }, wrapperCol: { span: 18 } }}
        />
      </Modal>
    </>
  )
}

export default InterfaceList
