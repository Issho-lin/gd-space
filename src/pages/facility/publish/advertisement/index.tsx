/*
 * @Author: linqibin
 * @Date: 2024-06-20 10:56:52
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-26 11:46:59
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import Project from '@/pages/facility/components/project'
import { useCallback, useEffect, useReducer, useState } from 'react'
import SearchForm from './search'
import { Form, FuncButton, Modal, NewTitle, Table } from '@components'
import { Typography, message } from 'antd'
import { LINK_TYPE, _columns } from './const'
import { useApi, useColumn } from '@hooks'
import AddModal from './add'
import dayjs from 'dayjs'

const Advertisement: React.FC = () => {
  const {
    Publish: { usePublishApi },
  } = useApi('Facility')
  const {
    getPublishListByPage,
    pageLoading,
    publishPages,
    total,
    addPublish,
    addLoading,
    editPublish,
    editLoading,
    dispatchPublish,
    deletePublish,
  } = usePublishApi()

  const [projectId, setProjectId] = useState<number>()
  const [projectName, setProjectName] = useState<string>()

  const [id, setId] = useState<string>()
  const [imagePath, setImagePath] = useState<string>('')

  const onChangeProject = useCallback((pid, pName) => {
    setProjectId(pid)
    setProjectName(pName)
  }, [])

  const [searchForm] = Form.useForm()
  const [form] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})
  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  const [showModal, setShowModal] = useState(false)

  const onAdd = () => {
    setShowModal(true)
    setId(undefined)
  }

  useEffect(() => {
    if (!projectId) return
    getPublishListByPage({
      ...queryParams,
      ...page,
      projectId,
      pubType: 0,
    })
  }, [getPublishListByPage, page, projectId, queryParams])

  const [msg, msgHolder] = message.useMessage()

  const onSort = useCallback(
    (sort: string, record: (typeof publishPages)[0]) => {
      if (isNaN(Number(sort)) || Number(sort) < 0) {
        return msg.info('只能输入不小于0的数字')
      }
      if (!projectId || !projectName) return
      editPublish(
        {
          id: record.id,
          title: record.title,
          pubType: 0,
          contentType: record.contentType,
          content: record.content,
          linkUrl: record.linkUrl,
          pubLocation: record.pubLocation,
          timerPubTime: record.timerPubTime,
          sort: Number(sort),
          projectId,
          projectName,
        },
        () => {
          setPage((p) => ({ ...p }))
        },
      )
    },
    [editPublish, msg, projectId, projectName],
  )

  const [modal, contextHolder] = Modal.useModal()

  const onPublish = (record: (typeof publishPages)[0]) => {
    modal.confirm({
      centered: true,
      title: `您确定要将广告【${record.title}】${record.status === 0 ? '上架' : '下架'}？`,
      onOk: async () => {
        await dispatchPublish({ id: record.id, status: +!record.status })
        setPage((p) => ({ ...p }))
      },
    })
  }

  const onAction = async (type: string, record: (typeof publishPages)[0]) => {
    if (type === 'edit') {
      setId(record.id)
      setImagePath(record.imagePath)
      setShowModal(true)
      form.setFieldsValue({
        title: record.title,
        contentType: record.contentType,
        linkType: record.linkUrl ? LINK_TYPE.URL : LINK_TYPE.NONE,
        linkUrl: record.linkUrl,
        pubLocation: [record.pubLocation],
        timerPubTime: record.timerPubTime ? dayjs(record.timerPubTime) : null,
        sort: record.sort,
      })
      if (record.contentType === 0) {
        form.setFieldValue('picture', [record.content])
      } else {
        form.setFieldValue('video', record.content)
      }
    } else if (type === 'delete') {
      await deletePublish({ id: record.id })
      if (publishPages.length === 1 && page.pageNum > 1) {
        setPage((p) => ({
          ...p,
          pageNum: p.pageNum - 1,
        }))
      } else {
        setPage((p) => ({ ...p }))
      }
    }
  }

  const [columns] = useColumn({
    _columns: [
      ..._columns,
      {
        key: 'sort',
        title: '排序',
        render: (v: string, record: (typeof publishPages)[0]) => (
          <Typography.Paragraph
            editable={
              record.status === 1
                ? false
                : { onChange: (sort) => onSort(sort, record), triggerType: ['icon'], maxLength: 5 }
            }
            style={{ marginBottom: 0, marginTop: 0 }}
          >
            {`${v}`}
          </Typography.Paragraph>
        ),
      },
    ],
    actions: ['pubilsh', 'edit', 'delete'],
    fixed: 'right',
    width: 140,
    onClick: onAction,
    renderCustom: {
      pubilsh: (record: (typeof publishPages)[0]) => {
        return <a onClick={() => onPublish(record)}>{record.status === 1 ? '下架' : '上架'}</a>
      },
    },
    disabled: (actionType, record: (typeof publishPages)[0]) => {
      return actionType === 'edit' && record.status === 1
    },
    deleteTip: (record: (typeof publishPages)[0]) => {
      return `您确定要删除广告【${record.title}】？`
    },
  })

  const onFinish = (data: any) => {
    if (!projectId || !projectName) {
      return
    }
    console.log(data)
    const params = {
      title: data.title,
      pubType: 0,
      contentType: data.contentType,
      content: data.contentType === 0 ? data.picture?.[0] : data.video,
      linkUrl: data.linkType === LINK_TYPE.NONE ? '' : data.linkUrl,
      pubLocation: data.pubLocation.join(','),
      timerPubTime: data.timerPubTime ? dayjs(data.timerPubTime).format('YYYY-MM-DD HH:mm:ss') : '',
      sort: data.sort,
      projectId,
      projectName,
    }
    if (!id) {
      addPublish(params, () => {
        setPage((p) => ({ ...p, pageNum: 1 }))
        setShowModal(false)
      })
    } else {
      editPublish(
        {
          ...params,
          id,
        },
        () => {
          setPage((p) => ({ ...p }))
          setShowModal(false)
        },
      )
    }
  }

  return (
    <Main>
      <Project value={projectId} onChange={onChangeProject} />
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={onAdd} />}>
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={publishPages}
        loading={pageLoading}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
      />
      <AddModal
        title={id ? '编辑' : '新增'}
        form={form}
        visible={showModal}
        onCancel={() => setShowModal(false)}
        onFinish={onFinish}
        confirmLoading={addLoading || editLoading}
        imagePath={imagePath}
      />
      {contextHolder}
      {msgHolder}
    </Main>
  )
}
export default Advertisement
