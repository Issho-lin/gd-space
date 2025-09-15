/*
 * @Author: liuyue
 * @Date: 2022-04-06 15:30:57
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-01 09:16:03
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Form, ButtonSeries, Button, FuncButton, Table, Select, NewTitle } from '@/components'

import { configurationColumns } from './const'
import { useApi, useColumn, useResize } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'

import { AddForm } from './addForm'
import Main from '@/layouts/main'

const AccessConfiguration: React.FC = () => {
  const [size] = useResize()
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { useConfigAPi, useAddConfigApi, useDeleteConfigApi, useModifyConfigApi } =
    useApi('SecurityConfig')

  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const { dispatchAddConfig, loading: addLoading } = useAddConfigApi()
  const { dispatchDeleteConfig } = useDeleteConfigApi()
  const { dispatchModifyConfig, loading: editLoading } = useModifyConfigApi()

  const { total, configList, fetchConfigList, loading } = useConfigAPi()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [filters, setFilters] = useState({})

  const [filterForm] = Form.useForm()
  const [addForm] = Form.useForm()

  const [showModal, setShowModal] = useState(false)
  const [isEdit, setIsEdit] = useState(false)
  const [isAdd, setIsAdd] = useState(false)
  const [configInfo, setConfigInfo] = useState({}) //某项项目配置信息
  const [title, setTitle] = useState('新增项目配置')

  //列表list构建 查询 操作
  const fetchList = useCallback(() => {
    fetchConfigList({
      ...page,
      ...filters,
    })
  }, [fetchConfigList, filters, page])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const handleAction = useCallback(
    (type, record) => {
      //编辑
      if (type === 'edit') {
        if (!showModal) {
          setShowModal(true)
          setConfigInfo(record)

          setIsAdd(false)
          setIsEdit(true)
          setTitle('编辑项目配置')
        }
        return
      }
      //删除
      if (type === 'delete') {
        dispatchDeleteConfig(record.id, () => {
          if (configList.length === 1 && page.pageNum > 1) {
            setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
          } else {
            setFilters((fs) => ({ ...fs }))
          }
        })
        return
      }
    },
    [configList.length, dispatchDeleteConfig, page.pageNum, showModal],
  )

  const [columns] = useColumn({
    _columns: configurationColumns,
    width: size > 1800 ? 80 : 100,
    actions: ['edit', 'delete'],
    onClick: handleAction,
    fixed: 'right',
  })

  //列表查询
  const handleSearch = useCallback(() => {
    const values = filterForm.getFieldsValue()
    setFilters(values)
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [filterForm])

  const onFinish = useCallback(
    (values) => {
      console.log(values, 'dispatchPark')
      if (isAdd) {
        dispatchAddConfig(values, () => {
          setShowModal(false)
          //setFilters((fs) => ({ ...fs }))
          setPage((p) => ({ ...p, pageNum: 1 }))
          setIsAdd(false)
        })
      }

      if (isEdit) {
        dispatchModifyConfig(values, () => {
          setShowModal(false)
          setFilters((fs) => ({ ...fs }))
          setIsEdit(false)
          setConfigInfo({})
        })
      }
    },
    [dispatchAddConfig, dispatchModifyConfig, isAdd, isEdit],
  )

  //添加
  const handleAddConfig = useCallback(() => {
    if (!showModal) {
      setShowModal(true)

      setIsEdit(false)
      setIsAdd(true)
      setTitle('新增项目配置')
    }
  }, [showModal])

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" onClick={handleAddConfig} icon="add">
                  新增项目配置
                </Button>
              ),
            }}
          />
        }
      >
        <Form width="auto" layoutMode="inline" form={filterForm}>
          <Form.Item name="projectId">
            <Select
              options={projectOptions}
              allowClear
              placeholder="请选择项目"
              style={{ width: 260 }}
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>
        </Form>
        <ButtonSeries>
          <Button type="primary" onClick={handleSearch} icon="search">
            查询
          </Button>
        </ButtonSeries>
      </NewTitle>
      <Table
        columns={columns}
        dataSource={configList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        rowKey={(record) => record.id}
        scrollX={1300}
        loading={loading}
      />

      <AddForm
        form={addForm}
        showModal={showModal}
        title={title}
        onFinish={onFinish}
        onCancel={() => {
          setShowModal(false)
          setConfigInfo({})
          if (isEdit) setIsEdit(false)
          if (isAdd) setIsAdd(false)
        }}
        onOk={() => addForm.submit()}
        defaultInfo={configInfo}
        isEdit={isEdit}
        isAdd={isAdd}
        confirmLoading={addLoading || editLoading}
      />
    </Main>
  )
}
export default AccessConfiguration
