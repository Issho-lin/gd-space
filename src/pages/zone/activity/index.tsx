/*
 * @Author: liuyue
 * @Date: 2024-10-10 16:18:08
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-19 15:49:49
 * @Description: 活动管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { NewTitle, FuncButton, Table, Button, Form, DataPanel, Modal } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { useEffect, useReducer, useState } from 'react'
import { ACTIVITY_STATUS, PUBLISH_STATUS, useColumnData } from './const'
import FilterForm from './filter'
import Main from '@/layouts/main'
import { Typography } from 'antd'
import AddModal from './add'
import dayjs from 'dayjs'
import ActivityDetail from './detail'

const ActivityManagement: React.FC = () => {
  const {
    ZoneActivity: { useActivityApi },
  } = useApi('Zone')
  const {
    getActivityPage,
    records,
    total,
    loading,
    publishActivity,
    addActivity,
    addLoading,
    updateActivity,
    updateLoading,
    getActivityCount,
    statistics,
  } = useActivityApi()

  const { columnData, activityStatus, setActivityStatus } = useColumnData()

  const [filterForm] = Form.useForm()

  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })
  const [queryParams, getQueryParams] = useReducer(() => {
    const { time, ...rest } = filterForm.getFieldsValue()
    const [activityStartTime, activityEndTime] =
      time?.map((item) => dayjs(item).format('YYYY-MM-DD')) ?? []
    return {
      ...rest,
      activityStartTime,
      activityEndTime,
    }
  }, {})

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  const onReset = () => {
    setActivityStatus(-1)
    filterForm.resetFields()
    onSearch()
  }

  useEffect(() => {
    const params = {
      ...queryParams,
      ...page,
    }
    if (activityStatus >= 0) {
      params.activityStatus = activityStatus
    }
    getActivityPage(params)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, queryParams, activityStatus])

  useEffect(() => {
    getActivityCount({ ...queryParams })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryParams])

  const [addForm] = Form.useForm()
  const [showAdd, setShowAdd] = useState(false)
  const [editId, setEditId] = useState<number>()

  const onAdd = () => {
    setShowAdd(true)
    setEditId(undefined)
  }

  const onFinish = (values) => {
    console.log(values, 'onFinish')
    if (!editId) {
      addActivity(values, () => {
        setPage((p) => ({ ...p, pageNum: 1 }))
        setShowAdd(false)
      })
      return
    }
    updateActivity({ id: editId, ...values }, () => {
      setPage((p) => ({ ...p }))
      setShowAdd(false)
    })
  }

  const onEdit = (record: (typeof records)[0]) => {
    setShowAdd(true)
    setEditId(record.id)
    addForm.setFieldsValue({
      projectId: record.projectId,
      activityName: record.activityName,
      activityAddress: record.activityAddress,
      activityTime:
        record.activityStartTime && record.activityEndTime
          ? [dayjs(record.activityStartTime), dayjs(record.activityEndTime)]
          : undefined,
      isHotActivity: !!record.isHotActivity,
      conditionSet: record.conditionSet === 2 ? [0, 1] : [record.conditionSet],
      isSignIn: record.isSignIn,
      activityImage: record.activityImage?.split(','),
      activityMethod: record.activityMethod,
      activityNotice: record.activityNotice,
      isEnroll: !!record.isEnroll,
      personLimit: record.personLimit,
      enrollTime:
        record.enrollStartTime && record.enrollEndTime
          ? [dayjs(record.enrollStartTime), dayjs(record.enrollEndTime)]
          : undefined,
      isApprove: !!record.isApprove,
      approvePersonList: record.approvePersonList.map((item) => ({
        id: item.userId,
        name: item.userName,
        mobile: item.userPhone,
        type: item.type,
        key: `${item.type}_${item.userId}`,
      })),
      messageNotice: !!record.messageNotice,
      // applicationMessage: !!record.applicationMessage,
    })
  }

  const [modal, contextHolder] = Modal.useModal()

  const onPublish = (record: (typeof records)[0]) => {
    modal.confirm({
      title: `您确定要${record.publishStatus === PUBLISH_STATUS.Published ? '撤销' : '发布'}活动【${
        record.activityName
      }】吗？`,
      centered: true,
      onOk: async () => {
        const code = await publishActivity({ id: record.id, publishStatus: +!record.publishStatus })
        if (code === 200) {
          setPage((p) => ({ ...p }))
        }
      },
    })
  }

  const [showDetail, setShowDetail] = useState(false)
  const [detailData, setDetailData] = useState<(typeof records)[0]>()

  const onShare = (record: (typeof records)[0]) => {
    modal.info({
      // title: '小程序链接：pages_activity/introduce/index?activityId=' + record.id
      title: (
        <div>
          小程序活动详情链接：
          <Typography.Text copyable>
            {`/pages_activity/introduce/index?activityId=${record.id}`}
          </Typography.Text>{' '}
        </div>
      ),
      centered: true,
    })
  }

  const handleAction = (type: string, record: (typeof records)[0]) => {
    if (type === 'edit') {
      onEdit(record)
      return
    } else if (type === 'detail') {
      setShowDetail(true)
      console.log(record)
      setDetailData(record)
    } else if (type === 'release') {
      onPublish(record)
    } else if (type === 'share') {
      onShare(record)
    }
  }

  const [columns] = useColumn({
    _columns: columnData,
    actions: ['edit', 'detail', 'release', 'share'],
    fixed: 'right',
    onClick: handleAction,
    width: 100,
    showCount: 3,
    disabled: (actionType, record: (typeof records)[0]) => {
      if (actionType === 'edit') {
        return (
          record.activityStatus === ACTIVITY_STATUS.End ||
          record.publishStatus === PUBLISH_STATUS.Published
        )
      }
      if (actionType === 'share') {
        return record.publishStatus === PUBLISH_STATUS.UnPublished
      }
      return false
    },
    renderCustom: {
      release: (record: (typeof records)[0]) => {
        return <a>{record.publishStatus === PUBLISH_STATUS.Published ? '撤销' : '发布'}</a>
      },
    },
  })

  return (
    <Main>
      <DataPanel data={statistics} loading={false} showSelect={false} />
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={onAdd}>
                  新增
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={onSearch} onReset={onReset} />
      </NewTitle>
      <Table
        columns={columns}
        dataSource={records}
        rowKey="id"
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        order
        loading={loading}
        scrollX="max-content"
      />
      <AddModal
        onFinish={onFinish}
        form={addForm}
        onCancel={() => setShowAdd(false)}
        showModal={showAdd}
        id={editId}
        confirmLoading={addLoading || updateLoading}
      />
      <ActivityDetail visible={showDetail} onClose={() => setShowDetail(false)} data={detailData} />
      {contextHolder}
    </Main>
  )
}
export default ActivityManagement
