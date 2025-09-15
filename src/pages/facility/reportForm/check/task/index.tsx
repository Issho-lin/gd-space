/*
 * @Author: linqibin
 * @Date: 2023-08-22 09:32:40
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 10:30:34
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Table, Typography } from 'antd'
import { Form, FuncButton, NewTitle } from '@/components'
import SearchForm from '../search'
import { useCallback, useEffect, useMemo, useReducer } from 'react'
import dayjs from 'dayjs'
import { useApi } from '@/hooks'
import { useNavigate } from 'react-router-dom'
import Main from '@/layouts/main'
// import { history } from 'umi'

const { Link } = Typography

const CheckTaskReport: React.FC = () => {
  const navigate = useNavigate()
  const {
    ReportFormCheck: { useCheckTaskApi },
  } = useApi('Facility')
  const { getCheckTaskList, checkTaskList, exportCheckTaskList } = useCheckTaskApi()

  const [searchForm] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    const params = searchForm.getFieldsValue()
    const [startTime, endTime] =
      params.time?.map((item: any) => dayjs(item).format('YYYY-MM-DD')) ?? []
    return {
      ...params,
      startTime,
      endTime,
      time: undefined,
    }
  }, {})

  useEffect(() => {
    getCheckTaskList(queryParams)
  }, [getCheckTaskList, queryParams])

  const onExport = () => {
    exportCheckTaskList(queryParams)
  }

  const handleCloClick = useCallback((record: any) => {
    navigate(`${location.pathname}/form?type=${record.type}`)
  }, [navigate])

  const columns = useMemo(() => {
    return [
      {
        key: 'index',
        title: '序号',
      },
      {
        key: '1',
        title: '起止时间',
      },
      {
        key: '2',
        title: '项目',
      },
      {
        key: '3',
        title: '路线任务总数',
        render: (text: string, record: any) => {
          return (
            <Link
              onClick={() => handleCloClick({ ...record, type: 1 })}
              style={{ color: '#2f73e6' }}
            >
              {text}
            </Link>
          )
        },
      },
      {
        key: '4',
        title: '路线任务完成数',
        render: (text: string, record: any) => {
          return (
            <Link
              onClick={() => handleCloClick({ ...record, type: 2 })}
              style={{ color: '#2f73e6' }}
            >
              {text}
            </Link>
          )
        },
      },
      {
        key: '5',
        title: '路线任务未完成数',
        render: (text: string, record: any) => {
          return (
            <Link
              onClick={() => handleCloClick({ ...record, type: 3 })}
              style={{ color: '#2f73e6' }}
            >
              {text}
            </Link>
          )
        },
      },
      {
        key: '6',
        title: '路线任务完成率',
      },
    ]
  }, [handleCloClick])

  return (
    <Main>
      <NewTitle renderOperate={<FuncButton code={['export']} onClick={onExport} />}>
        <SearchForm form={searchForm} onSearch={getQueryParams} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={checkTaskList}
        pagination={false}
        summary={(pageData) => {
          console.log(pageData)
          if (pageData.length === 0) {
            return null
          }
          return (
            <Table.Summary.Row>
              <Table.Summary.Cell index={0} colSpan={3}>
                合计
              </Table.Summary.Cell>
              <Table.Summary.Cell index={1}>1</Table.Summary.Cell>
              <Table.Summary.Cell index={2}>2</Table.Summary.Cell>
              <Table.Summary.Cell index={3}>3</Table.Summary.Cell>
              <Table.Summary.Cell index={4}>4</Table.Summary.Cell>
            </Table.Summary.Row>
          )
        }}
      />
    </Main>
  )
}
export default CheckTaskReport
