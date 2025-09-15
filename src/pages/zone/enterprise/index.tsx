/*
 * @Author: linqibin
 * @Date: 2024-09-23 09:59:34
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-10 15:58:36
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import Layout from '@/layouts/main'
import SearchForm from './search'
import { Button, FuncButton, NewTitle, Table } from '@components'
import { Form } from 'antd'
import { useEffect, useMemo, useReducer, useState } from 'react'
import { useApi, useColumn } from '@hooks'
import { useNavigate } from 'react-router-dom'
import CreateModal from './create'
import DetailModal from './detail'

const EnterpriseManage: React.FC = () => {
  const {
    ZoneEnterprise: { useEnterpriseApi },
  } = useApi('Zone')
  const {
    getEnterprisePages,
    records,
    total,
    pageLoading,
    addEnterprise,
    updateEnterprise,
    addLoading,
    updateLoading,
    deleteEnterprise,
  } = useEnterpriseApi()

  const { useFetchConstantsApi } = useApi('Common')
  const { fetchConstants, constants: enterpriseTypeList } = useFetchConstantsApi()

  useEffect(() => {
    if (!enterpriseTypeList.length) {
      fetchConstants({ constantsType: 'enterprise.type' })
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enterpriseTypeList.length])

  const enterpriseTypeOptions = useMemo(() => {
    return enterpriseTypeList.map((item) => ({
      label: item.name,
      value: +item.code,
    }))
  }, [enterpriseTypeList])

  const [searchForm] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  useEffect(() => {
    getEnterprisePages({ ...page, ...queryParams })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, queryParams])

  const [showModal, setShowModal] = useState(false)
  const [showDetail, setShowDetail] = useState(false)
  const [detailData, setDetailData] = useState<any>()
  const [id, setId] = useState<number>()
  const [form] = Form.useForm()

  const onAdd = () => {
    setShowModal(true)
    setId(undefined)
  }

  const onEdit = (record: (typeof records)[0]) => {
    setShowModal(true)
    setId(record.id)
    form.setFieldsValue(record)
  }

  const onDelete = async (record: (typeof records)[0]) => {
    const code = await deleteEnterprise({ id: record.id })
    if (code !== 200) {
      return
    }
    if (records.length === 1 && page.pageNum > 1) {
      setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
    } else {
      setPage((p) => ({ ...p }))
    }
  }

  const navigate = useNavigate()

  const onAdmin = (record: (typeof records)[0]) => {
    navigate(location.pathname + '/' + record.id)
  }

  const onDetail = (record: (typeof records)[0]) => {
    setDetailData({
      ...record,
      enterpriseTypeName:
        enterpriseTypeOptions.find((item) => `${item.value}` === `${record.enterpriseType}`)
          ?.label ?? '--',
    })
    setShowDetail(true)
  }

  const onActions = async (type: string, record: (typeof records)[0]) => {
    if (type === 'edit') {
      onEdit(record)
    } else if (type === 'delete') {
      await onDelete(record)
    } else if (type === 'detail') {
      onDetail(record)
    } else if (type === 'admin') {
      onAdmin(record)
    }
  }

  const [columns] = useColumn({
    _columns: [
      { key: 'enterpriseName', title: '企业名称', ellipsis: true },
      { key: 'projectName', title: '所属项目', ellipsis: true },
      { key: 'managerName', title: '联系人', ellipsis: true },
      { key: 'telephone', title: '联系方式' },
      {
        key: 'enterpriseType',
        title: '企业类型',
        render: (v: number) =>
          enterpriseTypeOptions.find((item) => item.value === v)?.label ?? '--',
      },
      { key: 'joined', title: '是否入驻', render: (v: boolean) => (v ? '是' : '否') },
    ],
    width: 160,
    actions: ['detail', 'edit', 'delete', 'admin'],
    fixed: 'right',
    onClick: onActions,
  })

  const onFinish = (values) => {
    console.log(values)
    if (id) {
      updateEnterprise({ id, ...values }, () => {
        setPage((p) => ({ ...p }))
        setShowModal(false)
      })
    } else {
      addEnterprise(values, () => {
        setPage((p) => ({ ...p, pageNum: 1 }))
        setShowModal(false)
      })
    }
  }
  return (
    <Layout>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={onAdd}>
                  新增企业
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        order
        columns={columns}
        dataSource={records}
        rowKey="id"
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={pageLoading}
      />
      <CreateModal
        visible={showModal}
        onCancel={() => setShowModal(false)}
        title={id ? '编辑企业' : '新增企业'}
        form={form}
        onFinish={onFinish}
        confirmLoading={addLoading || updateLoading}
        enterpriseTypeOptions={enterpriseTypeOptions}
      />
      <DetailModal visible={showDetail} onClose={() => setShowDetail(false)} data={detailData} />
    </Layout>
  )
}
export default EnterpriseManage
