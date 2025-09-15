/*
 * @Author: linqibin
 * @Date: 2022-01-14 16:00:25
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-31 11:13:00
 * @Description: 临时人员管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useEffect, useImperativeHandle, useMemo, useState } from 'react'
import { Form, Query, FuncButton, Button, Table, Select, NewTitle } from '@/components'
import { _columns } from './const'
import { useApi, useColumn, useResize } from '@/hooks'
import OperateForm from './form'
import ShareLinkModal from './share'
import dayjs from 'dayjs'
import type { ListType } from '@/api/community/access/temporary'
import authLayout from '../auth/layout'

const AccessTemporary: React.ForwardRefRenderFunction<
  any,
  {
    auth?: boolean
    onAction?: (type: string, record: ListType) => void
  }
> = ({ auth, onAction }, ref) => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { useAccessTemporaryApi } = useApi('AccessTemporary')
  const {
    fetchTemporaryList,
    temporaryList,
    total,
    dispatchDeleteTemporary,
    fetchTemporaryAccessInfo,
    loading,
  } = useAccessTemporaryApi()
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const [filterForm] = Form.useForm()
  const [operateForm] = Form.useForm()
  const [shareForm] = Form.useForm()

  const [filters, setFilters] = useState({})
  const [showModal, setShowModal] = useState(false)
  const [showShare, setShowShare] = useState(false)
  const [personId, setPersonId] = useState<number>()
  const [showFaceUrl, setShowFaceUrl] = useState<string>()
  const [faceUrl, setFaceUrl] = useState<string>()
  const [projectName, setProjectName] = useState<string>()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [size] = useResize()

  const fetchList = useCallback(() => {
    fetchTemporaryList({
      ...page,
      ...filters,
    })
  }, [fetchTemporaryList, filters, page])

  const handleEdit = useCallback(
    (record: ListType) => {
      setShowModal(true)
      setPersonId(record.personId)
      setFaceUrl(record.faceUrl)
      setShowFaceUrl(record.showFaceUrl)
      setProjectName(record.projectName)
      const { passStartTime, passEndTime } = record
      operateForm.setFieldsValue({
        ...record,
        passTime:
          passStartTime && passEndTime ? [dayjs(passStartTime), dayjs(passEndTime)] : undefined,
      })
    },
    [operateForm],
  )

  const handleDelete = useCallback(
    (record: ListType) => {
      dispatchDeleteTemporary(
        {
          personId: record.personId,
        },
        () => {
          if (temporaryList.length === 1 && page.pageNum > 1) {
            setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
          } else {
            setFilters((fs) => ({ ...fs }))
          }
        },
      )
    },
    [dispatchDeleteTemporary, page.pageNum, temporaryList.length],
  )

  const handleShare = useCallback(
    async (record: ListType) => {
      const res = await fetchTemporaryAccessInfo({
        personId: record.personId,
      })
      if (res) {
        shareForm.setFieldsValue({
          personName: res.personName,
          personPhone: res.personPhone,
          passTime: res.passTime,
          link: `${location.origin}/visitor/invite?personId=${res.personId}`,
        })
        setShowShare(true)
      }
    },
    [fetchTemporaryAccessInfo, shareForm],
  )

  const handleTableAction = useCallback(
    (type: string, record: ListType) => {
      switch (type) {
        case 'edit':
          handleEdit(record)
          break
        case 'delete':
          handleDelete(record)
          break
        case 'detail':
        case 'auth':
          onAction?.(type, record)
          break
        case 'share':
          handleShare(record)
          break
        default:
          break
      }
    },
    [handleEdit, handleDelete, onAction, handleShare],
  )

  const actions = useMemo<any>(() => {
    const action = ['edit', 'delete', 'share']
    if (auth) {
      action.unshift('auth', 'detail')
    }
    return action
  }, [auth])

  const [columns] = useColumn({
    _columns,
    width: size <= 1800 ? 180 : 150,
    actions,
    onClick: handleTableAction,
    // ellipsis: true,
    fixed: 'right',
    disabled: (type: string, record: ListType) => {
      return type === 'share' && !record.password
    },
  })

  const handleSearch = useCallback(() => {
    const values = filterForm.getFieldsValue()
    setFilters(values)
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [filterForm])

  const handleAdd = useCallback(() => {
    setShowModal(true)
    setPersonId(undefined)
    setShowFaceUrl(undefined)
    setFaceUrl(undefined)
  }, [])

  const onSuccess = useCallback(() => {
    fetchList()
    setShowModal(false)
  }, [fetchList])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    if (!showModal) {
      setShowFaceUrl('')
    }
  }, [showModal])

  useImperativeHandle(
    ref,
    () => ({
      fetchList,
    }),
    [fetchList],
  )

  return (
    <>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" onClick={handleAdd} icon="add">
                  新增访客
                </Button>
              ),
            }}
          />
        }
      >
        <Form form={filterForm} layoutMode="inline" width="auto">
          <Form.Item name="projectId">
            <Select
              style={{ width: 220 }}
              options={projectOptions}
              allowClear
              placeholder="选择所属项目"
            />
          </Form.Item>
          <Form.Item name="searchKey">
            <Query placeholder="输入人员姓名或手机号搜索" width={240} />
          </Form.Item>
        </Form>
        <Button type="primary" onClick={handleSearch} icon="search">
          查询
        </Button>
      </NewTitle>
      <Table
        columns={columns}
        dataSource={temporaryList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        scrollX={1300}
        loading={loading}
      />
      <OperateForm
        form={operateForm}
        visible={showModal}
        personId={personId}
        projectName={projectName}
        projectOptions={projectOptions}
        onCancel={() => {
          setShowModal(false)
        }}
        faceUrl={faceUrl}
        showFaceUrl={showFaceUrl}
        onSuccess={onSuccess}
        onChangeProject={setProjectName}
      />
      <ShareLinkModal form={shareForm} visible={showShare} onCancel={() => setShowShare(false)} />
    </>
  )
}
export default authLayout(React.forwardRef(AccessTemporary))
