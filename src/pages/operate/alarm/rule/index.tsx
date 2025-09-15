/*
 * @Author: linqibin
 * @Date: 2023-09-05 08:50:46
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-22 09:48:31
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, FuncButton, NewTitle, Table } from '@/components'
import SearchForm from './search'
import { _columns } from './const'
import { useApi, useColumn } from '@/hooks'
import CreateRule from './create'
import { useEffect, useReducer, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Main from '@/layouts/main'
// import { history } from 'umi'

const AlarmRule: React.FC = () => {
  const navigate = useNavigate()

  const { useAlarmConfigApi } = useApi('AlarmRule')
  const {
    getAlarmConfigPages,
    total,
    loading,
    alarmConfigPages,
    addAlarmConfig,
    invokeAlarmConfig,
    deleteAlarmConfig,
  } = useAlarmConfigApi()

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const [form] = Form.useForm()
  const [queryForm] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    return queryForm.getFieldsValue()
  }, {})
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const onSearch = () => {
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
    getQueryParams()
  }

  useEffect(() => {
    getAlarmConfigPages({
      ...queryParams,
      ...page,
    })
  }, [getAlarmConfigPages, page, queryParams])

  const [visible, setVisible] = useState(false)

  const onActions = (type: string, record: (typeof alarmConfigPages)[0]) => {
    if (type === 'invoke') {
      invokeAlarmConfig.run(
        {
          configId: record.id,
          alarmStatus: record.alarmStatus === 'NEVER' ? 'ALWAYS' : 'NEVER',
        },
        getQueryParams,
      )
    } else if (type === 'delete') {
      deleteAlarmConfig(
        {
          configId: record.id,
        },
        () => {
          if (page.pageNum > 1 && alarmConfigPages.length === 1) {
            setPage((p) => ({
              ...p,
              pageNum: p.pageNum - 1,
            }))
          } else {
            setPage((p) => ({ ...p }))
          }
        },
      )
    } else if (type === 'edit') {
      navigate(`${location.pathname}/${record.id}`, { state: record })
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['invoke', 'edit', 'delete'],
    fixed: 'right',
    width: 140,
    onClick: onActions,
    renderCustom: {
      invoke: (record: (typeof alarmConfigPages)[0]) => {
        return <a>{record.alarmStatus === 'NEVER' ? '启用' : '禁用'}</a>
      },
      edit: () => {
        return <a>编辑规则</a>
      },
    },
  })

  const onAdd = () => {
    setVisible(true)
  }

  const onFinish = (values: any) => {
    const project = projectOptions.find((item) => item.value === values.projectId)
    addAlarmConfig.run(
      {
        ...values,
        projectCode: project?.code,
        projectName: project?.label,
      },
      () => {
        setVisible(false)
        setPage((p) => ({
          ...p,
          pageNum: 1,
        }))
      },
    )
  }
  return (
    <Main>
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={onAdd} />}>
        <SearchForm form={queryForm} onSearch={onSearch} projectOptions={projectOptions} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={alarmConfigPages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading || invokeAlarmConfig.loading}
      />
      <CreateRule
        form={form}
        visible={visible}
        onCancel={() => setVisible(false)}
        onFinish={onFinish}
        projectOptions={projectOptions}
        confirmLoading={addAlarmConfig.loading}
      />
    </Main>
  )
}
export default AlarmRule
