/*
 * @Author: linqibin
 * @Date: 2024-06-20 18:04:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-25 15:09:31
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Drawer, FuncButton, NewTitle, Table } from '@components'
import { useApi, useColumn } from '@hooks'
import { _columns } from './const'
import AddModal from './add'
import { useEffect, useState } from 'react'
import { Form } from 'antd'

interface IProps {
  visible: boolean
  onClose: () => void
  onSuccess?: () => void
  projectId?: number
  projectName?: string
}

const TagManage: React.FC<IProps> = ({ visible, onClose, projectId, projectName, onSuccess }) => {
  const {
    Publish: { useTagApi },
  } = useApi('Facility')
  const {
    getTagListByPage,
    tagPageLoading,
    tagPages,
    total,
    deleteTag,
    addTagLoading,
    addTag,
    editTagLoading,
    editTag,
  } = useTagApi()

  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })

  useEffect(() => {
    if (visible && projectId) {
      getTagListByPage({ ...page, projectId, tagType: 'PUB_INFO' })
    }
  }, [getTagListByPage, page, projectId, visible])

  const [showModal, setShowModal] = useState(false)
  const [id, setId] = useState<string>()

  const [form] = Form.useForm()

  const onFinish = (v) => {
    console.log(v)
    if (!projectId || !projectName) {
      return
    }
    const params = {
      ...v,
      tagType: 'PUB_INFO',
      projectId,
      projectName,
    }
    if (!id) {
      addTag(params, () => {
        setPage((p) => ({ ...p, pageNum: 1 }))
        setShowModal(false)
        onSuccess?.()
      })
    } else {
      editTag({ ...params, id }, () => {
        setPage((p) => ({ ...p }))
        setShowModal(false)
        onSuccess?.()
      })
    }
  }

  const onAdd = () => {
    setShowModal(true)
    setId(undefined)
  }

  const onAction = async (type: string, record: (typeof tagPages)[0]) => {
    if (type === 'edit') {
      setShowModal(true)
      setId(record.id)
      form.setFieldsValue({
        tagName: record.tagName,
        remark: record.remark,
      })
    } else if (type === 'delete') {
      await deleteTag({ id: record.id })
      if (page.pageNum > 1 && tagPages.length === 1) {
        setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
      } else {
        setPage((p) => ({ ...p }))
      }
      onSuccess?.()
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['edit', 'delete'],
    admin: true,
    width: 140,
    fixed: 'right',
    onClick: onAction,
    deleteTip: (record: (typeof tagPages)[0]) => {
      return `您确定要删除标签【${record.tagName}】？`
    },
  })
  return (
    <Drawer title="标签管理" open={visible} width="75vw" onClose={onClose}>
      <NewTitle renderOperate={<FuncButton code={['add']} admin={true} onClick={onAdd} />} />
      <Table
        order
        rowKey="id"
        columns={columns}
        dataSource={tagPages}
        loading={tagPageLoading}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
      />
      <AddModal
        title={id ? '编辑' : '新增'}
        visible={showModal}
        onCancel={() => setShowModal(false)}
        form={form}
        onFinish={onFinish}
        confirmLoading={addTagLoading || editTagLoading}
      />
    </Drawer>
  )
}
export default TagManage
