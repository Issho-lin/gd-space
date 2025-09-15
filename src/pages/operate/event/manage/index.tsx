/*
 * @Author: liuyue
 * @Date: 2022-08-22 14:37:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 09:13:33
 * @Description: 场景管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import LeftList from './leftList'
import styles from './index.module.less'
import NewTitle from '@/components/newTitle'
import { Button, ButtonSeries, Form, FuncButton, Modal, Table } from '@/components'
import { Input } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import { useColumn, useTable } from '@/hooks'
import { _columns, rightFormData } from './const'
import Main from '@/layouts/main'
const EventManage: React.FC = () => {
  const [addForm] = Form.useForm()
  const [showModal, setShowModal] = useState(false)

  const [edit, setEdit] = useState(false)
  const [eventId, setEventId] = useState()

  const onCancel = useCallback(() => {
    setShowModal(false)
    addForm?.resetFields()
    setEdit(false)
    setEventId(undefined)
  }, [addForm])

  //列表
  const [filterForm] = Form.useForm()
  const { pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  useEffect(() => {
    console.log({ pageNum, pageSize, ...filters })
  }, [filters, pageNum, pageSize])

  const onActions = (type: string, record: any) => {
    switch (type) {
      case 'edit':
        setShowModal(true)
        setEdit(true)
        setEventId(record.id)
        break
      case 'delete':
        break
      default:
        break
    }
  }
  const [columns] = useColumn({
    _columns,
    actions: ['edit', 'delete'],
    fixed: 'right',
    width: 110,
    onClick: onActions,
  })

  const onFinish = useCallback(
    (values) => {
      console.log(values)

      if (!edit) {
        //新增
      } else {
        //编辑
        console.log(eventId)
      }
    },
    [edit, eventId],
  )

  return (
    <Main>
      <div className={styles.eventMange}>
        <LeftList />

        <div className={styles.right}>
          <NewTitle
            renderOperate={
              <FuncButton
                code={['add']}
                onClick={() => {
                  setShowModal(true)
                }}
              />
            }
          >
            <Form layoutMode="inline" form={filterForm}>
              <Form.Item name="searchKey">
                <Input placeholder="请输入计划名称" style={{ width: 190 }} />
              </Form.Item>
            </Form>
            <ButtonSeries>
              <Button
                type="primary"
                icon="search"
                onClick={() => {
                  setPage({ pageNum: 1 })
                  updateFilters()
                }}
              >
                搜索
              </Button>
            </ButtonSeries>
          </NewTitle>

          <Table
            rowKey="id"
            columns={columns}
            dataSource={[]}
            current={pageNum}
            pageSize={pageSize}
            onPageChange={setPage}
            total={0}
            order
          />
        </div>

        <Modal
          open={showModal}
          title={edit ? '编辑' : '新增' + '事件'}
          width={500}
          onOk={() => {
            addForm.submit()
          }}
          onCancel={onCancel}
        >
          <Form
            form={addForm}
            onFinish={onFinish}
            data={rightFormData}
            layout={{
              labelCol: { span: 7 },
              wrapperCol: { span: 15 },
            }}
          />
        </Modal>
      </div>
    </Main>
  )
}
export default EventManage
