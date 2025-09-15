/*
 * @Author: linqibin
 * @Date: 2023-09-20 14:12:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-04 09:14:53
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useApi, useColumn } from '@/hooks'
import { _columns } from './const'
import { Button, Form, FuncButton, Modal, NewTitle, Table } from '@/components'
import { useEffect, useState } from 'react'
import CreateVersion from './create'
import Main from '@/layouts/main'

const AppVersion: React.FC = () => {
  const { useAppVersionApi } = useApi('AppVersion')
  const {
    getAppVersionPages,
    versionList,
    total,
    releaseAppVersion,
    deleteAppVersion,
    addAppVersion,
    updateAppVersion,
    loading,
  } = useAppVersionApi()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    getAppVersionPages({ ...page })
  }, [getAppVersionPages, page])

  const [visible, setVisible] = useState(false)
  const [form] = Form.useForm()
  const [id, setId] = useState<string>()

  const onAdd = () => {
    setVisible(true)
    setId('')
  }

  const [modal, contextHolder] = Modal.useModal()

  const onActions = (type: string, record: (typeof versionList)[0]) => {
    if (type === 'release') {
      modal.confirm({
        title: `确定要发布版本号为${record.versionNumber}的${record.appType}安装包？`,
        centered: true,
        onOk: () => {
          releaseAppVersion(
            {
              id: record.id,
            },
            () => {
              setPage((p) => ({ ...p }))
            },
          )
        },
      })
    } else if (type === 'delete') {
      deleteAppVersion(
        {
          id: record.id,
        },
        () => {
          if (page.pageNum > 1 && versionList.length === 1) {
            setPage((p) => ({
              ...page,
              pageNum: p.pageNum - 1,
            }))
          } else {
            setPage((p) => ({ ...p }))
          }
        },
      )
    } else if (type === 'edit') {
      console.log(type, record)
      setId(record.id)
      setVisible(true)
      form.setFieldsValue(record)
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['release', 'edit', 'delete'],
    fixed: 'right',
    width: 120,
    onClick: onActions,
    disabled(actionType, record) {
      return actionType === 'release' && record.issueStatus > 0
    },
    deleteTip(record) {
      return `确定要删除版本号为${record.versionNumber}的${record.appType}安装包？`
    },
  })

  const onFinish = (values: any) => {
    console.log(values)
    if (id) {
      updateAppVersion.run(
        {
          ...values,
          id,
        },
        () => {
          setPage((p) => ({ ...p }))
          setVisible(false)
        },
      )
      return
    }
    addAppVersion.run(values, () => {
      setPage((p) => ({
        ...p,
        pageNum: 1,
      }))
      setVisible(false)
    })
  }
  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={onAdd}>
                  新建版本
                </Button>
              ),
            }}
          />
        }
      />
      <Table
        rowKey="id"
        columns={columns}
        dataSource={versionList}
        current={page.pageNum}
        pageSize={page.pageSize}
        total={total}
        onPageChange={setPage}
        loading={loading}
      />
      <CreateVersion
        id={id}
        visible={visible}
        onCancel={() => setVisible(false)}
        form={form}
        onFinish={onFinish}
        confirmLoading={id ? updateAppVersion.loading : addAppVersion.loading}
      />
      { contextHolder }
    </Main>
  )
}
export default AppVersion
