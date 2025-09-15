/*
 * @Author: liuyue
 * @Date: 2022-08-22 14:37:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-06 11:45:19
 * @Description: 移动推送
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { Switch } from 'antd'
import { _columns } from './const'
import AddForm from './add'
import { useEffect, useState } from 'react'
import Main from '@/layouts/main'

const MobilePush: React.FC = () => {
  const { usePushProviderApi } = useApi('PushProvider')
  const {
    total,
    loading,
    providerList,
    getPushProviderPages,
    addPushProvider,
    changePushProviderStatus,
    updatePushProvider,
  } = usePushProviderApi()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    getPushProviderPages(page)
  }, [getPushProviderPages, page])

  // 弹窗显示标识
  const [showModal, setShowModal] = useState(false)
  // 新增表单对象
  const [addForm] = Form.useForm()
  const [id, setId] = useState<number>()
  // 列表事件
  const onActions = (type: string, record: (typeof providerList)[0]) => {
    console.log(type, record)
    if (type === 'edit') {
      setShowModal(true)
      setId(record.id)
      addForm.setFieldsValue(record)
    }
  }
  const onSwitch = (record: (typeof providerList)[0]) => {
    changePushProviderStatus.run(
      {
        id: record.id,
        status: record.status === 1 ? 0 : 1,
      },
      () => {
        setPage((p) => ({ ...p }))
      },
    )
  }
  // 列表columns
  const [columns] = useColumn({
    _columns: [
      ..._columns,
      {
        key: 'status',
        title: '是否启用',
        render: (v: number, record: (typeof providerList)[0]) => {
          return <Switch checked={!!v} onChange={() => onSwitch(record)} />
        },
      },
    ],
    actions: ['edit'],
    fixed: 'right',
    onClick: onActions,
    width: 120,
  })

  // 新增编辑提交
  const onFinish = (values: any) => {
    console.log(values)
    if (id) {
      updatePushProvider.run(
        {
          id,
          // type: values.type,
          // name: values.name,
          // status: +values.status,
          // remark: values.remark,
          ...values,
          status: +values.status,
        },
        () => {
          setPage((p) => ({ ...p }))
          setShowModal(false)
        },
      )
      return
    }
    addPushProvider.run(
      {
        ...values,
        status: +values.status,
      },
      () => {
        setPage((p) => ({ ...p, pageNum: 1 }))
        setShowModal(false)
      },
    )
  }

  // 点击新增
  const onAdd = () => {
    setShowModal(true)
    setId(undefined)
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
                  添加服务商
                </Button>
              ),
            }}
          />
        }
      />
      <Table
        rowKey="id"
        columns={columns}
        dataSource={providerList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading || changePushProviderStatus.loading}
      />
      <AddForm
        id={id}
        visible={showModal}
        form={addForm}
        onCancel={() => setShowModal(false)}
        onFinish={onFinish}
        confirmLoading={addPushProvider.loading || updatePushProvider.loading}
      />
    </Main>
  )
}
export default MobilePush
