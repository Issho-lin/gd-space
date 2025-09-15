/*
 * @Author: linqibin
 * @Date: 2023-08-03 15:02:13
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-27 11:40:53
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, FuncButton, NewTitle, Table } from '@/components'
import MainWithFixedLeft from '@/layouts/withFixedLeft'
import Tree from '../type/tree'
import SearchForm from '../device/search'
import { _columns } from './const'
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import { useApi, useColumn } from '@/hooks'
import { useNavigate } from 'react-router-dom'
// import { history } from 'umi'

const DeviceKnowledgeBase = () => {
  const navigate = useNavigate()
  const {
    KnowledgeBaseRepo: { useKnowledgeBaseRepoApi },
    KnowledgeBaseConfig: { useKnowledgeBaseConfigApi },
  } = useApi('Facility')
  const { getKnowledgeBasePages, KnowledgeBasePages, loading, total, deleteKnowledgeBase } =
    useKnowledgeBaseRepoApi()

  const { getRolesForCurrentUser, roles } = useKnowledgeBaseConfigApi()

  useEffect(() => {
    getRolesForCurrentUser({
      repoType: 'REPAIR',
    })
  }, [getRolesForCurrentUser])

  useEffect(() => {
    console.log(roles)
  }, [roles])

  const [searchForm] = Form.useForm()

  // const [fileType, setFileType] = useState('-1')
  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const onSearch = useCallback(() => {
    getQueryParams()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [])

  const [catagoryId, setCatagoryId] = useState(0)
  // const [catagoryName, setCatagoryName] = useState('')

  useEffect(() => {
    if (!catagoryId) {
      return
    }
    getKnowledgeBasePages({
      ...page,
      catagoryId,
      repoType: 'REPAIR',
      ...queryParams,
    })
  }, [catagoryId, getKnowledgeBasePages, page, queryParams])

  const onAdd = () => {
    localStorage.removeItem('vditorvditor')
    navigate(location.pathname + '/1')
  }

  const onActions = (type: string, record: any) => {
    console.log(type)
    if (type === 'edit') {
      localStorage.removeItem('vditorvditor')
      navigate(location.pathname + '/1?id=' + record.id)
    } else if (type === 'detail') {
      navigate(location.pathname + '/2?id=' + record.id + '&repoType=' + record.repoType)
    } else if (type === 'delete') {
      deleteKnowledgeBase(
        {
          id: record.id,
        },
        () => {
          if (page.pageNum > 1 && KnowledgeBasePages.length === 1) {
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

  const actions = useMemo(() => {
    const isOperator = roles.includes('operation')
    const isReader = roles.includes('reader')
    const isAuthor = roles.includes('author')
    if (isOperator) {
      return ['detail', 'edit', 'delete']
    }
    if (isAuthor || isReader) {
      return ['detail']
    }
    return []
  }, [roles])

  const [columns] = useColumn({
    _columns,
    actions,
    fixed: 'right',
    width: 140,
    admin: true,
    onClick: onActions,
  })

  const onTreeChange = useCallback((value: number[], node: any) => {
    console.log(value, node)
    setCatagoryId(value[0])
    // setCatagoryName(node?.name)
  }, [])

  const treeTypeConfig = useMemo(() => {
    const isOperator = roles.includes('operation')
    const isReader = roles.includes('reader')
    const isAuthor = roles.includes('author')
    return {
      add: isOperator,
      edit: isOperator,
      detail: isOperator || isAuthor || isReader,
      delete: isOperator,
      auth: false,
    }
  }, [roles])

  return (
    <MainWithFixedLeft
      tree={<Tree repoType="REPAIR" config={treeTypeConfig} onChange={onTreeChange} />}
      treeContainerStyle={{ width: 220 }}
    >
      <NewTitle
        renderOperate={
          <FuncButton
            code={roles.includes('operation') || roles.includes('author') ? ['add'] : []}
            onClick={onAdd}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={KnowledgeBasePages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
    </MainWithFixedLeft>
  )
}
export default DeviceKnowledgeBase
