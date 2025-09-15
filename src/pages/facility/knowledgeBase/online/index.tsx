/*
 * @Author: linqibin
 * @Date: 2023-08-03 15:02:13
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-06 15:12:41
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, NewTitle, Table } from '@/components'
import MainWithFixedLeft from '@/layouts/withFixedLeft'
import Tree from '../type/tree'
import SearchForm from './search'
import { _columns } from './const'
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import AddOnlineKnowledgeBase from './add'
import { useApi, useColumn } from '@/hooks'
import { message } from 'antd'
import { downloadFilesAsZip } from '@/utils/file'

const OnlineKnowledgeBase = () => {
  const {
    KnowledgeBaseRepo: { useKnowledgeBaseRepoApi },
    KnowledgeBaseOnline: { useKnowledgeBaseOnlineApi },
  } = useApi('Facility')
  const { getKnowledgeBasePages, KnowledgeBasePages, total, loading, deleteKnowledgeBase } =
    useKnowledgeBaseRepoApi()

  const {
    addOnlineKnowledgeBase,
    editOnlineKnowledgeBase,
    getOnlineKnowledgeBaseAuth,
    functionCodeMap,
    downloadOnlineKnowledgeBase,
  } = useKnowledgeBaseOnlineApi()

  const [searchForm] = Form.useForm()
  const [addForm] = Form.useForm()

  // const [fileType, setFileType] = useState('-1')
  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }

  const [catagoryId, setCatagoryId] = useState(0)
  const [catagoryName, setCatagoryName] = useState('')
  const [rootId, setRootId] = useState(0)

  const functionCodes = useMemo(() => {
    console.log(rootId)

    return new Set(rootId ? functionCodeMap.get(rootId) : [])
  }, [functionCodeMap, rootId])

  useEffect(() => {
    if (!catagoryId || !functionCodes.has('VIEW')) {
      return
    }
    getKnowledgeBasePages({
      ...page,
      catagoryId,
      repoType: 'ONLINE',
      ...queryParams,
    })
  }, [catagoryId, functionCodes, getKnowledgeBasePages, page, queryParams])

  useEffect(() => {
    getOnlineKnowledgeBaseAuth()
  }, [getOnlineKnowledgeBaseAuth])

  const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([])

  const [id, setId] = useState<number>()

  const [showAdd, setShowAdd] = useState(false)

  const onActions = (type: string, record: any) => {
    console.log(type)
    if (type === 'edit') {
      setId(record.id)
      setShowAdd(true)
      addForm.setFieldsValue({
        remark: record.remark,
      })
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

  const onAdd = () => {
    addForm.setFieldsValue({ catagoryName })
    setShowAdd(true)
    setId(undefined)
  }

  const [downloading, setDownloading] = useState(false)

  const onDownload = () => {
    if (!selectedRowKeys.length) {
      return message.info('请选择要下载的文件')
    }
    setDownloading(true)
    Promise.all(
      selectedRowKeys.map((key: number) => {
        return downloadOnlineKnowledgeBase({ id: key })
      }),
    ).then((res) => {
      console.log(res)
      downloadFilesAsZip(res as any, '在线知识库')
      setDownloading(false)
    })
  }

  const actions = useMemo(() => {
    const arr: any[] = []
    console.log(functionCodes)

    if (functionCodes.has('EDIT')) {
      arr.push('edit')
    }
    if (functionCodes.has('DEL')) {
      arr.push('delete')
    }
    console.log(arr)

    return arr
  }, [functionCodes])

  const [columns] = useColumn({
    _columns,
    actions,
    fixed: 'right',
    width: 140,
    onClick: onActions,
    admin: true,
  })

  const onTreeChange = useCallback((value: number[], node: any) => {
    console.log(value, node)
    setCatagoryId(value[0])
    setCatagoryName(node?.name)
    setRootId(node?.rootId)
  }, [])

  const onFinish = (values: any) => {
    console.log(values)
    if (id) {
      editOnlineKnowledgeBase.run(
        {
          id,
          remark: values.remark,
        },
        () => {
          setPage((p) => ({ ...p }))
          setShowAdd(false)
        },
      )
      return
    }
    addOnlineKnowledgeBase.run(
      {
        file: values.file,
        catagoryId,
        remark: values.remark,
      },
      () => {
        setPage((p) => ({
          ...p,
          pageNum: 1,
        }))
        setShowAdd(false)
      },
    )
  }

  const treeTypeConfig = useMemo(() => {
    return {
      add: true,
      edit: true,
      detail: true,
      delete: true,
      auth: true,
    }
  }, [])

  return (
    <MainWithFixedLeft
      tree={<Tree repoType="ONLINE" config={treeTypeConfig} onChange={onTreeChange} />}
      treeContainerStyle={{ width: 220 }}
    >
      <NewTitle
        renderOperate={
          <ButtonSeries>
            {functionCodes.has('ADD') && (
              <Button type="primary" icon="add" onClick={onAdd}>
                新增
              </Button>
            )}
            {functionCodes.has('DL') && (
              <Button type="primary" icon="download" onClick={onDownload} loading={downloading}>
                下载
              </Button>
            )}
          </ButtonSeries>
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
        rowSelection={{
          type: 'checkbox',
          selectedRowKeys,
          onChange: setSelectedRowKeys as any,
        }}
      />
      <AddOnlineKnowledgeBase
        visible={showAdd}
        form={addForm}
        onCancel={() => setShowAdd(false)}
        id={id}
        onFinish={onFinish}
        confirmLoading={addOnlineKnowledgeBase.loading || editOnlineKnowledgeBase.loading}
      />
    </MainWithFixedLeft>
  )
}
export default OnlineKnowledgeBase
