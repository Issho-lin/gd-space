/*
 * @Author: linqibin
 * @Date: 2024-09-29 17:52:05
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-10 09:28:00
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from '@/layouts/main'
import { FuncButton, NewTitle, Table } from '@components'
import SearchForm from './search'
import { Form } from 'antd'
import { useEffect, useReducer, useState } from 'react'
import { useApi, useColumn } from '@hooks'
import { _columns } from './const'
import CreateModal from './create'

const ZoneMap: React.FC = () => {
  const {
    ZoneMap: { useMapApi },
  } = useApi('Zone')
  const {
    getMapPages,
    records,
    total,
    loading,
    addMap,
    addLoading,
    updateMap,
    updateLoading,
    deleteMap,
  } = useMapApi()

  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })
  const [searchForm] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  const onSearch = () => {
    getQueryParams()
  }

  useEffect(() => {
    getMapPages({ ...page, ...queryParams })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryParams, page])

  const [form] = Form.useForm()
  const [id, setId] = useState<number>()
  const [showModal, setShowModal] = useState(false)

  const onAdd = () => {
    setShowModal(true)
    setId(undefined)
  }

  const onActions = async (type: string, record: (typeof records)[0]) => {
    if (type === 'edit') {
      setId(record.id)
      setShowModal(true)
      form.setFieldsValue(record)
    } else if (type === 'delete') {
      const code = await deleteMap({ id: record.id })
      if (code !== 200) {
        return
      }
      if (records.length === 1 && page.pageNum > 1) {
        setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
      } else {
        setPage((p) => ({ ...p }))
      }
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
    if (!id) {
      addMap(values, () => {
        setPage((p) => ({ ...p, pageNum: 1 }))
        setShowModal(false)
      })
    } else {
      updateMap({ id, ...values }, () => {
        setPage((p) => ({ ...p }))
        setShowModal(false)
      })
    }
  }

  return (
    <Layout>
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={onAdd} />}>
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        order
        rowKey="id"
        columns={columns}
        dataSource={records}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
      <CreateModal
        title={id ? '编辑项目地图' : '新增项目地图'}
        form={form}
        onFinish={onFinish}
        visible={showModal}
        onCancel={() => setShowModal(false)}
        confirmLoading={addLoading || updateLoading}
      />
    </Layout>
  )
}
export default ZoneMap
