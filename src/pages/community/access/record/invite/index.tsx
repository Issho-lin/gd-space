/*
 * @Author: linqibin
 * @Date: 2022-09-19 08:44:55
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-01 15:43:26
 * @Description: 访客邀请记录
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useReducer, useState } from 'react'
import { Button, FuncButton, Table, Form, NewTitle } from '@/components'
import { useColumn, useApi } from '@/hooks'
import { FilterForm } from './form'
import { _columns } from './const'
import dayjs from 'dayjs'
import Detail from './detail'
import type { InviteLogType } from '@/api/community/access/record'
import Main from '@/layouts/main'

const VisitorInviteRecord: React.FC = () => {
  const { useAccessInviteRecordApi } = useApi('AccessRecord')
  const {
    fetchVisitorInviteLog,
    inviteLog,
    inviteLogTotal,
    downloadVisitorInviteLog,
    fetchVisitorOpenLog,
    openLog,
    loading,
    logLoading,
    downloading,
  } = useAccessInviteRecordApi()

  const [filterForm] = Form.useForm()
  const [detailForm] = Form.useForm()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [showDetail, setShowDetail] = useState(false)
  const [faceImg, setFaceImg] = useState('')

  const [filters, updateFilter] = useReducer(() => {
    const { inviteTime, ...values } = filterForm.getFieldsValue()
    const [startTime, endTime] =
      inviteTime?.map((time: string) => dayjs(time).format('YYYY-MM-DD HH:mm:ss')) ?? []
    return {
      ...values,
      startTime,
      endTime,
    }
  }, {})

  const fetchList = useCallback(() => {
    fetchVisitorInviteLog({
      ...page,
      ...filters,
    })
  }, [fetchVisitorInviteLog, filters, page])

  const handleActions = useCallback(
    async (type: string, record: InviteLogType) => {
      if (type === 'detail') {
        detailForm.setFieldsValue(record)
        setFaceImg(record.showFaceUrl)
        await fetchVisitorOpenLog({
          userId: record.personId,
          pageNum: 1,
          pageSize: 100,
        })
        setShowDetail(true)
      }
    },
    [detailForm, fetchVisitorOpenLog],
  )

  const [columns] = useColumn({
    _columns,
    actions: ['detail'],
    onClick: handleActions,
    fixed: 'right',
  })

  const onSearch = useCallback(() => {
    updateFilter()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [])

  const onExport = useCallback(() => {
    downloadVisitorInviteLog({
      ...filters,
    })
  }, [downloadVisitorInviteLog, filters])

  useEffect(() => {
    fetchList()
  }, [fetchList])
  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['export']}
            render={{
              export: (
                <Button type="primary" icon="export" onClick={onExport} loading={downloading}>
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm form={filterForm} />
        <Button type="primary" icon="search" onClick={onSearch}>
          查询
        </Button>
      </NewTitle>
      <Table
        rowKey="personId"
        columns={columns}
        dataSource={inviteLog}
        total={inviteLogTotal}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        scrollX="max-content"
        loading={loading}
      />
      <Detail
        visible={showDetail}
        form={detailForm}
        logList={openLog}
        faceImg={faceImg}
        onClose={() => {
          setShowDetail(false)
        }}
        loading={logLoading}
      />
    </Main>
  )
}
export default VisitorInviteRecord
