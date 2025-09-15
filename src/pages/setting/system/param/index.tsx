/*
 * @Author: linqibin
 * @Date: 2021-12-13 10:35:02
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-12 15:48:44
 * @Description: 参数设置
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useState, useCallback, useEffect, useMemo } from 'react'
import { Title, Button, Table, Form, FuncButton, Modal, Select } from '@/components'
import { buildFormData } from './const'
import { useApi, useColumn, useResize } from '@/hooks'
import Main from '@/layouts/main'

const Param: React.FC = () => {
  const { useParamApi } = useApi('Param')
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchParamList, total, paramList, dispatchAddOrUpdateParam, dispatchDeleteParam } =
    useParamApi()
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const [filters, setFilters] = useState({})
  const [showModal, setShowModal] = useState(false)
  const [isEdit, setIsEdit] = useState(false)
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [form] = Form.useForm()
  const [filterForm] = Form.useForm()

  const [size] = useResize()
  // 获取列表
  const fetchList = useCallback(() => {
    fetchParamList({
      ...page,
      ...filters,
    })
  }, [fetchParamList, page, filters])
  // 条件查询
  const onFilterFinish = useCallback(() => {
    const values = filterForm.getFieldsValue()
    setFilters(values)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [filterForm])
  // 新增
  const handleAdd = useCallback((code) => {
    if (code === 'add') {
      setShowModal(true)
    }
  }, [])
  // 编辑
  const handleEdit = useCallback(
    (record) => {
      setIsEdit(true)
      setShowModal(true)
      form.setFieldsValue({
        ...record,
        projectId: +record.projectId,
        doorOpenRecord: record.doorOpenRecord || 0,
      })
    },
    [form],
  )
  // 删除
  const handleDelete = useCallback(
    (record) => {
      dispatchDeleteParam(
        {
          projectId: +record.projectId,
        },
        () => {
          if (paramList.length === 1 && page.pageNum > 1) {
            setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
          } else {
            setFilters((v) => ({ ...v }))
          }
        },
      )
    },
    [dispatchDeleteParam, page.pageNum, paramList.length],
  )
  // 表格操作
  const handleTableAction = useCallback(
    (type, record) => {
      switch (type) {
        case 'edit':
          handleEdit(record)
          break
        case 'delete':
          handleDelete(record)
          break
        default:
          break
      }
    },
    [handleDelete, handleEdit],
  )
  // 表格各列
  const _columns = useMemo(() => {
    return [
      {
        key: 'projectCode',
        title: '项目编号',
        ellipsis: true,
      },
      {
        key: 'projectName',
        title: '项目名称',
        ellipsis: true,
      },
      {
        key: 'androidBluetooth',
        title: 'Android蓝牙阈值',
        width: size <= 1360 ? 140 : 'auto',
      },
      {
        key: 'androidWifi',
        title: 'AndroidWIFI阈值',
        width: size <= 1360 ? 140 : 'auto',
      },
      {
        key: 'iosBluetooth',
        title: 'IOS蓝牙阈值',
        width: size <= 1360 ? 110 : 'auto',
      },
      {
        key: 'doorOpenRecord',
        title: '开门记录',
        width: size <= 1360 ? 90 : 'auto',
        render: (text: number) => {
          return text ? '是' : '否'
        },
      },
      {
        key: 'isEnableRemoteOpen',
        title: '远程开门',
        width: size <= 1360 ? 90 : 'auto',
        render: (text: number) => {
          return text ? '是' : '否'
        },
      },
      {
        key: 'isEnableTempStopPay',
        title: '临停缴费',
        width: size <= 1360 ? 90 : 'auto',
        render: (text: number) => {
          return text ? '是' : '否'
        },
      },
      {
        key: 'isEnableVisitorAppoint',
        title: '访客邀请',
        width: size <= 1360 ? 90 : 'auto',
        render: (text: number) => {
          return text ? '是' : '否'
        },
      },
      {
        key: 'passwordValidity',
        title: '密码有效期(小时)',
        width: size <= 1360 ? 140 : 'auto',
      },
    ]
  }, [size])
  // 表格操作栏
  const [columns] = useColumn({
    _columns,
    actions: ['edit', 'delete'],
    width: 110,
    onClick: handleTableAction,
    fixed: 'right',
  })
  // 表单控件change监听
  const onFieldChange = useCallback(
    (name, _e, option) => {
      if (name === 'projectId' && option) {
        form.setFieldsValue({
          projectCode: option.code,
        })
      }
    },
    [form],
  )
  // 新增编辑数据提交
  const onFinish = useCallback(
    (values) => {
      let projectId
      if (isEdit) {
        projectId = form.getFieldValue('projectId')
      }
      dispatchAddOrUpdateParam(
        {
          isEdit,
          projectId,
          ...values,
        },
        () => {
          fetchList()
          setShowModal(false)
        },
      )
    },
    [dispatchAddOrUpdateParam, fetchList, form, isEdit],
  )
  // 构建表单数据
  const formData = useMemo(() => {
    return buildFormData(projectOptions, isEdit)
  }, [projectOptions, isEdit])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    if (!showModal) {
      form.resetFields()
      setIsEdit(false)
    }
  }, [form, showModal])
  return (
    <Main>
      <Title>
        <Form layoutMode="inline" width="100%" form={filterForm}>
          <Form.Item name="projectId">
            <Select
              options={projectOptions}
              allowClear
              showSearch
              optionFilterProp="label"
              style={{ width: 180 }}
              placeholder="请选择项目"
            />
          </Form.Item>
        </Form>
        <FuncButton code={['add']} onClick={handleAdd}>
          <Button type="primary" icon="search" onClick={onFilterFinish}>
            查询
          </Button>
        </FuncButton>
      </Title>
      <Table
        columns={columns}
        dataSource={paramList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        scrollX="max-content"
      />
      <Modal
        visible={showModal}
        width={576}
        onCancel={() => {
          setShowModal(false)
        }}
        onOk={() => form.submit()}
        title={`${isEdit ? '编辑' : '新增'}项目参数信息`}
      >
        <Form
          form={form}
          data={formData}
          width={400}
          style={{ margin: 'auto' }}
          layout={{ labelCol: { span: 10 }, wrapperCol: { span: 12 } }}
          onChange={onFieldChange}
          onFinish={onFinish}
        />
      </Modal>
    </Main>
  )
}
export default Param
