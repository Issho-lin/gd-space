/*
 * @Author: linqibin
 * @Date: 2024-08-14 11:16:30
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-28 17:25:24
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { FuncButton, NewTitle, Table } from '@components'
import { useApi, useColumn } from '@hooks'
import SettingModal from './setting'
import { useEffect, useState } from 'react'
import { Form } from 'antd'
import DetailModal from './detail'
import { _columns } from './const'

const Approver: React.FC = () => {
  const { useMeterApproverApi } = useApi('MeterReadingApprover')
  const {
    getApproverConfigPages,
    loading,
    records,
    total,
    saveOrUpdateApprover,
    getApproverConfigDetail,
    detail,
  } = useMeterApproverApi()

  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })

  useEffect(() => {
    getApproverConfigPages({ ...page })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page])

  const [form] = Form.useForm()

  const [showModal, setShowModal] = useState(false)
  const [id, setId] = useState<number>()

  const onAdd = () => {
    setShowModal(true)
    setId(undefined)
  }

  const [showDetail, setShowDetail] = useState(false)

  const [columns] = useColumn({
    _columns,
    actions: ['config', 'detail'],
    width: 120,
    fixed: 'right',
    renderCustom: {
      config: () => {
        return <a>设置</a>
      },
    },
    onClick: (actionType, record: (typeof records)[0]) => {
      if (actionType === 'config') {
        console.log(record)
        setId(record.id)
        setShowModal(true)
        form.setFieldsValue({
          projectId: record.projectId,
          publicTaskPoolDispatcher: record.publicTaskPoolDispatcher.map((item) => ({
            id: item.userId,
            name: item.userName,
            type: item.type,
            key: `${item.type}_${item.userId}`,
          })),
          publicTaskPoolHandler: record.publicTaskPoolHandler.map((item) => ({
            id: item.userId,
            name: item.userName,
            type: item.type,
            key: `${item.type}_${item.userId}`,
          })),
          taskApprover: record.taskApprover.map((item) => ({
            id: item.userId,
            name: item.userName,
            type: item.type,
            key: `${item.type}_${item.userId}`,
          })),
        })
      } else if (actionType === 'detail') {
        setShowDetail(true)
        getApproverConfigDetail({ id: record.id })
      }
    },
  })

  const onFinish = (data: any) => {
    console.log(data)
    saveOrUpdateApprover({ ...data, id }).then(() => {
      setPage((p) => ({ ...p, pageNum: id ? p.pageNum : 1 }))
      setShowModal(false)
    })
  }

  return (
    <>
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={onAdd} />} />
      <Table
        order
        rowKey="id"
        columns={columns}
        dataSource={records}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
      <SettingModal
        form={form}
        id={id}
        visible={showModal}
        onClose={() => setShowModal(false)}
        onFinish={onFinish}
      />
      <DetailModal visible={showDetail} onClose={() => setShowDetail(false)} data={detail} />
    </>
  )
}
export default Approver
