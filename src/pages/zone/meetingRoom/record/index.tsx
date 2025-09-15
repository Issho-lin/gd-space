/*
 * @Author: linqibin
 * @Date: 2024-11-06 10:29:14
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-14 16:18:01
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from '@/layouts/main'
import SearchForm from './search'
import { Form } from 'antd'
import { Button, FuncButton, NewTitle, Table } from '@components'
import { useApi, useColumn } from '@hooks'
import { _columns, APPROVE_STATUS } from './const'
import DetailModal from './detail'
import { useEffect, useReducer, useState } from 'react'
import dayjs from 'dayjs'

const MeetingRoomRecord: React.FC = () => {
  const {
    ZoneMeetingRoom: { useMeetingRoomRecordApi },
  } = useApi('Zone')
  const {
    getMeetingRoomRecordPages,
    total,
    loading,
    records,
    exportMeetingRoomBookingRecord,
    exportLoading,
    approveMeetingRoomBooking,
    approveLoading,
    rejectMeetingRoomBooking,
    rejectLoading,
    cancelMeetingRoomBooking,
    cancelLoading,
  } = useMeetingRoomRecordApi()

  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })

  const [searchForm] = Form.useForm()
  const [queryParams, getQueryParams] = useReducer(() => {
    const { time, ...rest } = searchForm.getFieldsValue()
    const [startTime, endTime] = time?.map((item) => dayjs(item).format('YYYY-MM-DD')) ?? []
    return {
      ...rest,
      startTime,
      endTime,
    }
  }, {})

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  useEffect(() => {
    getMeetingRoomRecordPages({ ...page, ...queryParams })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, queryParams])

  const [visible, setVisible] = useState(false)
  const [isApprove, setIsApprove] = useState(false)
  const [info, setInfo] = useState<(typeof records)[0]>()

  const onActions = (actionType: string, record: (typeof records)[0]) => {
    setVisible(true)
    setInfo(record)
    setIsApprove(actionType === 'approve')
  }

  const [columns] = useColumn({
    _columns,
    actions: ['approve', 'detail'],
    width: 120,
    fixed: 'right',
    onClick: onActions,
    renderCustom: {
      approve: (record: (typeof records)[0]) => {
        if (record.approveStatus === APPROVE_STATUS.WAITING && record.hasApproveAuth) {
          return <a>审核</a>
        } else if (record.approveStatus === APPROVE_STATUS.WAITING) {
          return <a>详情</a>
        }
        return null
      },
      detail: (record: (typeof records)[0], actions: string[]) => {
        if (!actions.includes('approve') || record.approveStatus !== APPROVE_STATUS.WAITING) {
          return <a>详情</a>
        }
        return null
      },
    },
  })

  const onExport = () => {
    exportMeetingRoomBookingRecord({ ...queryParams })
  }

  const onPass = (remarks: string) => {
    if (!info?.id) {
      return
    }
    approveMeetingRoomBooking({ id: info.id, remarks }, () => {
      setVisible(false)
      setPage((p) => ({ ...p }))
    })
  }

  const onReject = (remarks: string) => {
    if (!info?.id) {
      return
    }
    rejectMeetingRoomBooking({ id: info.id, remarks }, () => {
      setVisible(false)
      setPage((p) => ({ ...p }))
    })
  }

  const onCancel = () => {
    if (!info?.id) {
      return
    }
    cancelMeetingRoomBooking({ id: info.id }, () => {
      setVisible(false)
      setPage((p) => ({ ...p }))
    })
  }

  return (
    <Layout>
      <NewTitle
        screenAdaptation
        renderOperate={
          <FuncButton
            code={['export']}
            render={{
              export: (
                <Button type="primary" icon="export" loading={exportLoading} onClick={onExport}>
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        rowKey="id"
        order
        columns={columns}
        dataSource={records}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
      <DetailModal
        visible={visible}
        onClose={() => setVisible(false)}
        isApprove={isApprove}
        info={info}
        onPass={onPass}
        onReject={onReject}
        passLoading={approveLoading}
        rejectLoading={rejectLoading}
        cancelLoading={cancelLoading}
        onCancel={onCancel}
      />
    </Layout>
  )
}
export default MeetingRoomRecord
