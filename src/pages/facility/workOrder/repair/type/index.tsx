/*
 * @Author: linqibin
 * @Date: 2023-06-27 18:28:35
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 17:53:31
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import MainWithFixedLeft from '@/layouts/withFixedLeft'
import { Input, InputNumber, Tabs } from 'antd'
import { Button, Descriptions, Form, FuncButton, Modal, Select, Table } from '@/components'
import Tree from './tree'
import { useCallback, useEffect, useState } from 'react'
import { useApi, useColumn } from '@/hooks'
import { _columns } from './const'
import dayjs from 'dayjs'

const RepairTypeConfig = () => {
  const {
    WorkOrderRepair: { useRepairTypeApi, useRepairTypeProjectApi },
  } = useApi('Facility')
  const { getRepairTypeInfo, repairTypeInfo } = useRepairTypeApi()
  const {
    total,
    loading,
    getRelatedProjectList,
    relatedProjectList,
    getUnRelatedProjectList,
    unRelatedProjectList,
    dispatchRelatedProject,
    dispatchUnRelatedProject,
    dispatchEditRelatedProject,
  } = useRepairTypeProjectApi()

  const [repairTypeId, setRepairTypeId] = useState<number>()
  const [repairTypeName, setRepairTypeName] = useState<string>()
  const [manHour, setManHour] = useState<number>()
  const [cost, setCost] = useState<number>()
  const [active, setActive] = useState('1')
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const onTreeChange = useCallback((ids: number[], node) => {
    if (!ids?.length) return
    console.log(node)
    setRepairTypeId(ids[0])
    setRepairTypeName(node.name)
    setManHour(node.manHour)
    setCost(node.cost)
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])

  const fetchRepairTypeInfo = useCallback(() => {
    if (!repairTypeId || active !== '1') return
    getRepairTypeInfo({
      id: repairTypeId,
    })
  }, [active, getRepairTypeInfo, repairTypeId])

  useEffect(() => {
    fetchRepairTypeInfo()
  }, [fetchRepairTypeInfo])

  useEffect(() => {
    if (!repairTypeId || active !== '2') return
    getRelatedProjectList({ repairTypeId, ...page })
    getUnRelatedProjectList({ repairTypeId })
  }, [active, getRelatedProjectList, getUnRelatedProjectList, page, repairTypeId])

  const [visible, setVisible] = useState(false)
  const [showEdit, setShowEdit] = useState(false)
  const [editId, setEditId] = useState<number>()
  const [form] = Form.useForm()
  const [editForm] = Form.useForm()

  const [modal, contextHolder] = Modal.useModal()

  const onActions = (type: string, record: typeof relatedProjectList[0]) => {
    console.log(type)
    if (type === 'edit') {
      setShowEdit(true)
      setEditId(record.id)
      editForm.setFieldsValue(record)
    } else if (type === 'relevance') {
      modal.confirm({
        title: `确认取消关联项目【${record.projectName}】？`,
        centered: true,
        onOk: async () => {
          return await dispatchUnRelatedProject(
            {
              id: record.id,
            },
            () => {
              if (!repairTypeId) return
              // getRelatedProjectList({ repairTypeId })
              if (page.pageNum > 1 && relatedProjectList.length === 1) {
                setPage((pre) => ({
                  ...pre,
                  pageNum: pre.pageNum - 1,
                }))
              } else {
                setPage((p) => ({ ...p }))
              }
              getUnRelatedProjectList({ repairTypeId })
            },
          )
        },
      })
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['edit', 'relevance'],
    fixed: 'right',
    width: 120,
    onClick: onActions,
    renderCustom: {
      relevance: () => {
        return <a>取消关联</a>
      },
    },
  })

  const onRelatedProject = () => {
    setVisible(true)
  }

  const [projects, setProjects] = useState<
    {
      projectId: number
      projectName: string
    }[]
  >([])

  useEffect(() => {
    if (!visible) {
      form.resetFields()
      setProjects([])
    }
  }, [form, visible])

  useEffect(() => {
    if (!showEdit) {
      editForm.resetFields()
    }
  }, [editForm, showEdit])

  const onChangeProject = (_v: any, info: any) => {
    setProjects(
      info.map((item: any) => ({
        projectId: item.value,
        projectName: item.children,
      })),
    )
  }

  const onFinish = () => {
    if (!repairTypeId || !repairTypeName) return

    dispatchRelatedProject.run(
      {
        repairTypeId,
        repairTypeName,
        projectJSON: JSON.stringify(projects),
        manHour,
        cost,
      },
      () => {
        setVisible(false)
        // getRelatedProjectList({ repairTypeId })
        setPage((p) => ({ ...p, pageNum: 1 }))
        getUnRelatedProjectList({ repairTypeId })
      },
    )
  }

  const onEditFinish = (value: any) => {
    console.log(value)
    if (!editId) return
    dispatchEditRelatedProject.run(
      {
        id: editId,
        manHour: value.manHour,
        cost: value.cost,
      },
      () => {
        setShowEdit(false)
        if (!repairTypeId) return
        // getRelatedProjectList({ repairTypeId })
        setPage((p) => ({ ...p }))
        getUnRelatedProjectList({ repairTypeId })
      },
    )
  }

  const onSuccess = useCallback(
    (data: any) => {
      fetchRepairTypeInfo()
      setCost(data.cost)
      setManHour(data.manHour)
    },
    [fetchRepairTypeInfo],
  )

  return (
    <MainWithFixedLeft
      tree={<Tree onChange={onTreeChange} onSuccess={onSuccess} />}
      treeContainerStyle={{ width: 220 }}
    >
      <Tabs activeKey={active} onChange={setActive}>
        <Tabs.TabPane tab="默认设置" key="1">
          <Descriptions>
            <Descriptions.Item label="种类名称" span={12}>
              {repairTypeInfo?.name}
            </Descriptions.Item>
            <Descriptions.Item label="最近编辑" span={12}>
              {repairTypeInfo?.modifierName}
            </Descriptions.Item>
            <Descriptions.Item label="定额工时（分钟）" span={12}>
              {repairTypeInfo?.manHour}
            </Descriptions.Item>
            <Descriptions.Item label="编辑时间" span={12}>
              {repairTypeInfo?.updateTime
                ? dayjs(repairTypeInfo.updateTime).format('YYYY-MM-DD HH:mm:ss')
                : ''}
            </Descriptions.Item>
            <Descriptions.Item label="人工费（元）" span={12}>
              {repairTypeInfo?.cost}
            </Descriptions.Item>
            <Descriptions.Item label="排序" span={12}>
              {repairTypeInfo?.sort}
            </Descriptions.Item>
          </Descriptions>
        </Tabs.TabPane>
        <Tabs.TabPane tab="关联项目" key="2">
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button
                  onClick={onRelatedProject}
                  type="primary"
                  icon="add"
                  style={{ marginBottom: 10, marginLeft: 0 }}
                >
                  新增
                </Button>
              ),
            }}
          />
          <Table
            rowKey="id"
            columns={columns}
            dataSource={relatedProjectList}
            current={page.pageNum}
            pageSize={page.pageSize}
            total={total}
            onPageChange={setPage}
            loading={loading}
          />
        </Tabs.TabPane>
      </Tabs>
      <Modal
        open={visible}
        onCancel={() => setVisible(false)}
        title="选择项目"
        onOk={() => form.submit()}
        confirmLoading={dispatchRelatedProject.loading}
      >
        <Form
          form={form}
          onFinish={onFinish}
          layoutMode="vertical"
          layout={{ labelCol: { span: 24 }, wrapperCol: { span: 24 } }}
        >
          <Form.Item name="projectId" label="项目名称" rules={[{ required: true }]}>
            <Select mode="multiple" onChange={onChangeProject}>
              {unRelatedProjectList.map((item) => (
                <Select.Option key={item.projectId} value={item.projectId}>
                  {item.projectName}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
      <Modal
        open={showEdit}
        onCancel={() => setShowEdit(false)}
        title="编辑"
        onOk={() => editForm.submit()}
        confirmLoading={dispatchEditRelatedProject.loading}
      >
        <Form
          form={editForm}
          onFinish={onEditFinish}
          layoutMode="vertical"
          layout={{ labelCol: { span: 24 }, wrapperCol: { span: 24 } }}
        >
          <Form.Item name="projectName" label="项目名称">
            <Input disabled />
          </Form.Item>
          <Form.Item name="repairTypeName" label="维修种类名称">
            <Input disabled />
          </Form.Item>
          <Form.Item name="manHour" label="定额工时（分钟）">
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="cost" label="人工费">
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
      { contextHolder }
    </MainWithFixedLeft>
  )
}
export default RepairTypeConfig
