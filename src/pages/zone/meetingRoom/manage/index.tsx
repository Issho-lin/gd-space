/*
 * @Author: linqibin
 * @Date: 2024-11-06 08:49:53
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-18 09:52:36
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from '@/layouts/main'
import SearchForm from './search'
import { FuncButton, NewTitle, Table } from '@components'
import { Form, Typography } from 'antd'
import { useApi, useColumn } from '@hooks'
import { useNavigate } from 'react-router-dom'
import { useEffect, useReducer, useState } from 'react'
import { useProjectStore } from '@store/projects'
import dayjs from 'dayjs'
import modal from 'antd/es/modal'

const MeetingRoomManage: React.FC = () => {
  const {
    ZoneMeetingRoom: { useMeetingRoomApi },
  } = useApi('Zone')
  const {
    getMeetingRoomPages,
    total,
    records,
    loading,
    activateMeetingRoom,
    activateLoading,
    deleteMeetingRoom,
  } = useMeetingRoomApi()

  const projectMap = useProjectStore((state) => state.projectMap)

  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })

  const [searchForm] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})
  const onSearch = () => {
    setPage((p) => ({ ...p, pageNum: 1 }))
    getQueryParams()
  }

  useEffect(() => {
    getMeetingRoomPages({ ...page, ...queryParams })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page])

  const navigate = useNavigate()

  const onAdd = () => {
    navigate(location.pathname + '/1')
  }

  const onInvoke = (record: (typeof records)[0]) => {
    activateMeetingRoom({ id: record.id, enableStatus: !record.enableStatus }, () => {
      setPage((p) => ({ ...p }))
    })
  }

  const onEdit = (record: (typeof records)[0]) => {
    navigate(location.pathname + '/1?id=' + record.id, { state: record })
  }

  const onDelete = async (record: (typeof records)[0]) => {
    const code = await deleteMeetingRoom({ id: record.id })
    if (code !== 200) {
      return
    }
    if (records.length === 1 && page.pageNum > 1) {
      setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
    } else {
      setPage((p) => ({ ...p }))
    }
  }

  const onDetail = (record: (typeof records)[0]) => {
    navigate(location.pathname + '/2?id=' + record.id, { state: record })
  }

  const onActions = async (actionType: string, record: (typeof records)[0]) => {
    if (actionType === 'invoke') {
      modal.confirm({
        title: `请确认是否${!!record.enableStatus ? '禁用' : '启用'}【${record.roomName}】？`,
        centered: true,
        onOk: () => {
          onInvoke(record)
        },
      })
    } else if (actionType === 'edit') {
      onEdit(record)
    } else if (actionType === 'delete') {
      await onDelete(record)
    } else if (actionType === 'detail') {
      onDetail(record)
    }
  }

  const [columns] = useColumn({
    _columns: [
      {
        key: 'projectId',
        title: '所属项目',
        ellipsis: true,
        render: (v: number) => projectMap.get(v),
      },
      { key: 'roomTypeName', title: '会议室类型' },
      { key: 'roomName', title: '会议室名称', ellipsis: true },
      { key: 'creator', title: '创建人' },
      {
        key: 'createTime',
        title: '创建时间',
        render: (v: number) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
      },
      {
        key: 'updateTime',
        title: '最后更新时间',
        render: (v: number) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
      },
      {
        key: 'enableStatus',
        title: '状态',
        render: (v: boolean) => (
          <Typography.Text type={v ? 'success' : 'danger'}>
            {v ? '已启用' : '已禁用'}
          </Typography.Text>
        ),
      },
    ],
    actions: ['invoke', 'edit', 'delete', 'detail'],
    width: 140,
    fixed: 'right',
    onClick: onActions,
    renderCustom: {
      invoke: (record: (typeof records)[0]) => <a>{record.enableStatus ? '禁用' : '启用'}</a>,
    },
    deleteTip: (record) => `确认删除【${record.roomName}】吗？`,
  })
  return (
    <Layout>
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={onAdd} />}>
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        rowKey="id"
        order
        columns={columns}
        dataSource={records}
        total={total}
        loading={loading || activateLoading}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
      />
    </Layout>
  )
}
export default MeetingRoomManage
