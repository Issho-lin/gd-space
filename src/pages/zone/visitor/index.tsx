/*
 * @Author: linqibin
 * @Date: 2024-09-24 08:54:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-21 15:25:44
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from '@/layouts/main'
import { Button, DataPanel, FuncButton, NewTitle, Table } from '@/components'
import SearchForm from './search'
import { Form } from 'antd'
import { useEffect, useReducer, useState } from 'react'
import dayjs from 'dayjs'
import { _columns } from './const'
import { useApi, useColumn } from '@hooks'
import ApproveModal from './approve'
import DetailModal from './detail'
import { useNavigate } from 'react-router-dom'
import { useUserStore } from '@store/user'

const VisitorAppointment: React.FC = () => {
  const {
    ZoneVisitor: { useVisitorApi },
  } = useApi('Zone')
  const {
    getVisitorAppointmentStatis,
    statistics,
    getVisitorAppointmentPages,
    records,
    loading,
    total,
    getVisitorAppointmentInfo,
    approveVisitorAppointment,
    approveLoading,
    rejectVisitorAppointment,
    rejectLoading,
  } = useVisitorApi()

  useEffect(() => {
    getVisitorAppointmentStatis()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const imagePath = useUserStore((state) => state.imagePath)

  const [searchForm] = Form.useForm()
  const [queryParams, getQueryParams] = useReducer(() => {
    const { time, ...rest } = searchForm.getFieldsValue()
    const [visitStartTime, visitEndTime] =
      time?.map((item) => dayjs(item).format('YYYY-MM-DD HH:mm')) ?? []
    return {
      ...rest,
      visitStartTime,
      visitEndTime,
    }
  }, {})
  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })

  const onSearch = () => {
    getQueryParams()
  }

  useEffect(() => {
    getVisitorAppointmentPages({ ...queryParams, ...page })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryParams, page])

  const [showApprove, setShowApprove] = useState(false)
  const [showDetail, setShowDetail] = useState(false)
  const [form] = Form.useForm()
  const [projectId, setProjectId] = useState<number>()
  const [userId, setUserId] = useState<string>()
  const [ownerId, setOwnerId] = useState<string>()
  const [id, setId] = useState<number>()
  const [detail, setDetail] = useState<any>()
  const [visitorName, setVisitorName] = useState<string>()
  const [phone, setPhone] = useState<string>()

  const onTableAction = async (type: string, record: (typeof records)[0]) => {
    if (type === 'approve') {
      setShowApprove(true)
    } else if (type === 'detail') {
      setShowDetail(true)
    }
    const res = await getVisitorAppointmentInfo({ id: record.id })
    if (!res) return
    setProjectId(record.projectId)
    setUserId(record.userId)
    setOwnerId(record.visitorPersonId)
    setVisitorName(record.nickName)
    setPhone(record.mobile)
    setId(record.id)
    const faceUrl = record.faceUrl ? imagePath + record.faceUrl : ''
    setDetail({ ...res, ...record, faceUrl })
    form.setFieldsValue({ ...res, ...record, remark: '', faceUrl })
  }

  const [columns] = useColumn({
    _columns,
    actions: ['approve', 'detail'],
    width: 140,
    fixed: 'right',
    onClick: onTableAction,
    renderCustom: {
      approve: (record: (typeof records)[0]) => {
        if (record.appointmentStatus === 'pendingreview') {
          return <a>审核</a>
        }
        return null
      },
    },
  })

  const navigate = useNavigate()

  const onFinish = (values: any) => {
    if (values.approveRst === 1) {
      if (!userId || !projectId) {
        return
      }
      // 通过
      approveVisitorAppointment(
        {
          userId,
          ownerId,
          passTime: values.visitTime?.split('~'),
          faceUrl: values.faceUrl,
          projectId,
          remark: values.remark,
          buildIds: values.buildIds,
          personType: 107,
          visitorName,
          phone,
        },
        () => {
          setPage((p) => ({ ...p }))
          setShowApprove(false)
        },
      )
    } else {
      if (!id) return
      rejectVisitorAppointment({ id, remark: values.remark }, () => {
        setPage((p) => ({ ...p }))
        setShowApprove(false)
      })
    }
  }

  return (
    <Layout>
      <DataPanel data={statistics} showSelect={false} />
      <NewTitle
        renderOperate={
          <FuncButton
            code={['openRecord']}
            render={{
              openRecord: (
                <Button type="primary" onClick={() => navigate(location.pathname + '/1')}>
                  开门记录
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        order
        rowKey="id"
        columns={columns}
        dataSource={records}
        total={total}
        loading={loading}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
      />
      <ApproveModal
        form={form}
        visible={showApprove}
        projectId={projectId}
        userId={userId}
        onCancel={() => setShowApprove(false)}
        confirmLoading={approveLoading || rejectLoading}
        onFinish={onFinish}
      />
      <DetailModal visible={showDetail} data={detail} onClose={() => setShowDetail(false)} />
    </Layout>
  )
}
export default VisitorAppointment
