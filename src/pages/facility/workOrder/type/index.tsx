/*
 * @Author: linqibin
 * @Date: 2023-06-27 17:11:00
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-30 16:42:20
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import { useApi, useColumn } from '@/hooks'
import SearchForm from './search'
// import { JSON2XML } from './FlowDesign/json2xml'
// import { testJson } from './FlowDesign/json'
import { useEffect, useReducer, useState } from 'react'
import AddWorkOrderType from './add'
import { Switch } from 'antd'
import { useNavigate } from 'react-router-dom'
import Main from '@/layouts/main'
// import { history } from 'umi'

const WorkOrderType: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { projectOptions, fetchProjectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const {
    WorkOrderType: { useWorkOrderTypeApi },
  } = useApi('Facility')
  const {
    getWorkOrderTypePages,
    total,
    loading,
    workOrderTypePages,
    addWorkOrderType,
    updateWorkOrderType,
    activeWorkOrderType,
    deleteWorkOrderType,
  } = useWorkOrderTypeApi()

  const navigate = useNavigate()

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
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  const onReset = () => {
    searchForm.resetFields()
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  useEffect(() => {
    getWorkOrderTypePages({
      ...page,
      ...queryParams,
    })
  }, [getWorkOrderTypePages, page, queryParams])

  // useEffect(() => {
  //   JSON2XML(testJson)
  // }, [])

  const [showAdd, setShowAdd] = useState(false)
  const [id, setId] = useState<number>()
  const [form] = Form.useForm()

  const onAdd = () => {
    setShowAdd(true)
    setId(undefined)
  }

  const onFinish = (values: any) => {
    console.log(values)
    if (id) {
      updateWorkOrderType.run(
        {
          id,
          typeDesc: values.typeDesc,
          typeStatus: values.typeStatus,
        },
        () => {
          setShowAdd(false)
          setPage((p) => ({ ...p }))
        },
      )
      return
    }
    addWorkOrderType.run(values, () => {
      setShowAdd(false)
      setPage((p) => ({ ...p, pageNum: 1 }))
    })
  }

  const onSwitch = (record: typeof workOrderTypePages[0]) => {
    activeWorkOrderType.run(
      {
        id: record.id,
        typeStatus: record.typeStatus === 1 ? 0 : 1,
      },
      () => {
        setPage((p) => ({ ...p }))
      },
    )
  }

  const onActions = (type: string, record: typeof workOrderTypePages[0]) => {
    if (type === 'edit') {
      setId(record.id)
      setShowAdd(true)
      form.setFieldsValue({
        ...record,
        typeStatus: !!record.typeStatus,
      })
    } else if (type === 'delete') {
      deleteWorkOrderType({ id: record.id }, () => {
        if (page.pageNum > 1 && workOrderTypePages.length === 1) {
          setPage((p) => ({
            ...p,
            pageNum: p.pageNum - 1,
          }))
        } else {
          setPage((p) => ({ ...p }))
        }
      })
    } else if (type === 'processConfig') {
      navigate(
        location.pathname +
          '/' +
          record.id +
          '?typeCode=' +
          record.typeCode +
          '&projectId=' +
          record.projectId,
      )
    }
  }

  const [columns] = useColumn({
    _columns: [
      {
        key: 'projectName',
        title: '所属项目',
      },
      {
        key: 'typeCode',
        title: '工单类型编码',
      },
      {
        key: 'typeName',
        title: '工单类型名称',
      },
      {
        key: 'typeDesc',
        title: '工单说明',
        ellipsis: true,
      },
      {
        key: 'typeStatus',
        title: '是否启用',
        render: (v: number, record: typeof workOrderTypePages[0]) => {
          return <Switch checked={!!v} onChange={() => onSwitch(record)} />
        },
      },
      {
        key: 'createTime',
        title: '修改时间',
      },
    ],
    actions: ['edit', 'delete', 'processConfig'],
    fixed: 'right',
    width: 140,
    onClick: onActions,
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
                  创建工单类型
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm
          form={searchForm}
          projectOpts={projectOptions}
          onSearch={onSearch}
          onReset={onReset}
        />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={workOrderTypePages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
      <AddWorkOrderType
        id={id}
        form={form}
        projectOpts={projectOptions}
        visible={showAdd}
        onFinish={onFinish}
        onCancel={() => setShowAdd(false)}
        confirmLoading={addWorkOrderType.loading || updateWorkOrderType.loading}
      />
    </Main>
  )
}
export default WorkOrderType
