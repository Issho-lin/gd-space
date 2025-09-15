/*
 * @Author: linqibin
 * @Date: 2023-08-22 09:32:40
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-30 17:40:38
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Table, Typography } from 'antd'
import { Form, FuncButton, NewTitle } from '@/components'
import SearchForm from '../search'
import { useCallback, useEffect, useMemo, useReducer } from 'react'
// import { history } from 'umi'
import { useApi } from '@/hooks'
import dayjs from 'dayjs'
import { useNavigate } from 'react-router-dom'
import Main from '@/layouts/main'

const { Link } = Typography

const MaintainTaskReport: React.FC = () => {
  const navigate = useNavigate()
  const {
    ReportFormMaintain: { useMaintainTaskApi },
  } = useApi('Facility')
  const { getMaintainTaskList, maintainTaskList, exportMaintainTaskList } = useMaintainTaskApi()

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
    getMaintainTaskList(queryParams)
  }, [getMaintainTaskList, queryParams])

  const onExport = () => {
    exportMaintainTaskList(queryParams)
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
        key: '5',
        title: '资产分类',
      },
      {
        key: '3',
        title: '任务完成情况',
        children: [
          {
            key: '3-1',
            title: '任务总数',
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
            key: '3-2',
            title: '已完成数',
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
            key: '3-3',
            title: '未完成数',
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
            key: '3-4',
            title: '完成率',
          },
        ],
      },
      {
        key: '4',
        title: '任务关闭情况',
        children: [
          {
            key: '4-1',
            title: '已过期关闭数',
            render: (text: string, record: any) => {
              return (
                <Link
                  onClick={() => handleCloClick({ ...record, type: 4 })}
                  style={{ color: '#2f73e6' }}
                >
                  {text}
                </Link>
              )
            },
          },
          {
            key: '4-2',
            title: '过期关闭率',
          },
          {
            key: '4-3',
            title: '未过期关闭数',
            render: (text: string, record: any) => {
              return (
                <Link
                  onClick={() => handleCloClick({ ...record, type: 5 })}
                  style={{ color: '#2f73e6' }}
                >
                  {text}
                </Link>
              )
            },
          },
          {
            key: '4-4',
            title: '未过期关闭率',
          },
        ],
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
        bordered
        columns={columns}
        dataSource={maintainTaskList}
        pagination={false}
        summary={(pageData) => {
          console.log(pageData)
          if (pageData.length === 0) {
            return null
          }
          return (
            <Table.Summary.Row>
              <Table.Summary.Cell index={0} colSpan={4}>
                合计
              </Table.Summary.Cell>
              <Table.Summary.Cell index={1}>1</Table.Summary.Cell>
              <Table.Summary.Cell index={2}>2</Table.Summary.Cell>
              <Table.Summary.Cell index={3}>3</Table.Summary.Cell>
              <Table.Summary.Cell index={4}>4</Table.Summary.Cell>
              <Table.Summary.Cell index={5}>5</Table.Summary.Cell>
              <Table.Summary.Cell index={6}>6</Table.Summary.Cell>
              <Table.Summary.Cell index={7}>7</Table.Summary.Cell>
              <Table.Summary.Cell index={8}>8</Table.Summary.Cell>
            </Table.Summary.Row>
          )
        }}
      />
    </Main>
  )
}
export default MaintainTaskReport
