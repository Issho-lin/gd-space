/*
 * @Author: liuyue
 * @Date:  2023-02-14 14:23:39
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-11 14:19:27
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Button, Form, FuncButton, NewTitle, SelectWithCache, Table } from '@/components'
import { useApi } from '@/hooks'
import { Divider, Input, Row, message } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import AddModel from './addModel'
import { useColumns } from './const'
import Main from '@/layouts/main'

const ParameterConfiguration: React.FC = () => {
  const {
    Parameter: { useStatisticalIndexApi },
  } = useApi('Buildings')
  const {
    total,
    loading,
    statisticalIndexList,
    fetchStatisticalIndexList,
    dispatchAddStatisticalIndex,
    dispatchUpdateStatisticalIndex,
    dispatchDelStatisticalIndex,
    dispatchShowStatisticalIndex,
  } = useStatisticalIndexApi()

  //项目
  const [projectId, setProjectId] = useState()

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  //新增
  const [showModal, setShowModal] = useState(false)
  const [addForm] = Form.useForm()
  const [edit, setEdit] = useState(false)
  const [editId, setEditId] = useState()
  const [editInfo, setEditInfo] = useState<any>()

  const onCancel = useCallback(() => {
    setShowModal(false)
    addForm?.resetFields()
    setEdit(false)
    setEditInfo({})
    setEditId(undefined)
    // setPage({ pageNum: 1, pageSize: 10 })
  }, [addForm])

  const onFinish = useCallback(
    (values) => {
      console.log(values)
      if (!edit) {
        dispatchAddStatisticalIndex.run({ ...values }, () => {
          onCancel()
        })
      } else {
        dispatchUpdateStatisticalIndex.run({ ...values, id: editId }, () => {
          onCancel()
          message.success('编辑成功！')
        })
      }
    },
    [dispatchAddStatisticalIndex, dispatchUpdateStatisticalIndex, edit, editId, onCancel],
  )

  const handleAdd = useCallback(() => {
    setShowModal(true)
  }, [])

  //列表
  const [indexName, setIndexName] = useState<any>()
  const [searchVal, setSearchVal] = useState<string>()

  const onSearch = useCallback(() => {
    setPage({ pageNum: 1, pageSize: 10 })
    setIndexName(searchVal)
  }, [searchVal])

  const handleAction = useCallback(
    (type, record) => {
      if (type === 'edit') {
        setShowModal(true)
        setEdit(true)
        setEditInfo(record)
        setEditId(record.id)
        addForm.setFieldsValue({ ...record, runningFlag: record?.runningFlag === 1 ? true : false })
        return
      }
      if (type === 'delete') {
        console.log(record)
        dispatchDelStatisticalIndex({ id: record.id }, () => {
          setPage({ pageNum: 1, pageSize: 10 })
        })
        return
      }
    },
    [addForm, dispatchDelStatisticalIndex],
  )

  const onShowChange = useCallback(
    (record: any, checked) => {
      console.log(checked, record)
      if (!projectId) {
        return
      }
      dispatchShowStatisticalIndex.run(
        {
          id: record.id,
          projectId: projectId,
          runningFlag: checked ? 1 : 0,
        },
        () => {
          setPage((p) => ({ ...p }))
        },
      )
    },
    [dispatchShowStatisticalIndex, projectId],
  )

  const [columns] = useColumns(onShowChange, handleAction)

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchStatisticalIndexList({ ...page, projectId, indexName })
  }, [fetchStatisticalIndexList, indexName, page, projectId])

  return (
    <Main>
      <Row>
        <SelectWithCache
          options={projectOptions}
          placeholder="请选择项目"
          style={{ width: 240 }}
          value={projectId}
          cacheKey="selectedCache-eleDevice"
          onChange={(v) => {
            setProjectId(v)
          }}
          initValue={true}
        />
      </Row>
      <Divider style={{ marginBottom: 0 }} />
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={handleAdd} />}>
        <Input
          placeholder="请输入统计指标"
          style={{ width: 190 }}
          value={searchVal}
          onChange={(e) => {
            setSearchVal(e.target.value)
          }}
        />
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
      </NewTitle>
      <Table
        columns={columns}
        dataSource={statisticalIndexList}
        rowKey="id"
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading || dispatchShowStatisticalIndex.loading}
      />

      <AddModel
        showModal={showModal}
        form={addForm}
        onFinish={onFinish}
        onCancel={() => {
          onCancel()
        }}
        onOk={() => {
          addForm.submit()
        }}
        edit={edit}
        editInfo={editInfo}
        treeProjectId={projectId}
        confirmLoading={
          dispatchAddStatisticalIndex.loading || dispatchUpdateStatisticalIndex.loading
        }
      />
    </Main>
  )
}
export default ParameterConfiguration
