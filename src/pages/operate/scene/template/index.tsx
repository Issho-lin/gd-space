/*
 * @Author: liuyue
 * @Date: 2022-08-22 14:37:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-01 10:52:57
 * @Description: 场景模板管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import { useColumn, useApi } from '@/hooks'
import { useEffect, useReducer, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SearchForm from './search'
import { _columns } from './const'
import { Switch } from 'antd'
import Main from '@/layouts/main'
// import MessageForm from './add/message'

const SceneTemplateManage: React.FC = () => {
  const navigate = useNavigate()
  // api
  const { useSceneTemplateApi } = useApi('Scene')
  const {
    fetchSceneTemplateList,
    total,
    templateList,
    dispatchDeleteSceneTemplate,
    dispatchInvokeSceneTemplate,
    loading,
  } = useSceneTemplateApi()
  // 查询表单对象
  const [searchForm] = Form.useForm()
  // 查询参数
  const [filters, updateFilters] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})
  // 分页参数
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  // 列表查询
  useEffect(() => {
    fetchSceneTemplateList({
      ...filters,
      ...page,
    })
  }, [fetchSceneTemplateList, filters, page])
  // 点击搜索或重置
  const onSearch = () => {
    updateFilters()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }
  // 删除
  const onDelete = (record: typeof templateList[0]) => {
    dispatchDeleteSceneTemplate(
      {
        id: record.id,
      },
      () => {
        setPage((p) => {
          if (p.pageNum > 1 && templateList.length === 1) {
            return {
              ...p,
              pageNum: p.pageNum - 1,
            }
          }
          return { ...p }
        })
      },
    )
  }
  // 编辑
  const onEdit = (record: typeof templateList[0]) => {
    navigate(location.pathname + `/2?id=${record.id}`)
  }
  // 查看详情
  const onView = (record: typeof templateList[0]) => {
    navigate(location.pathname + `/3?id=${record.id}`)
  }
  // 列表操作事件
  const onActions = (type: string, record: typeof templateList[0]) => {
    console.log(type, record)
    switch (type) {
      case 'delete':
        onDelete(record)
        break
      case 'edit':
        onEdit(record)
        break
      case 'overview':
        onView(record)
        break
      default:
        break
    }
  }
  // 切换状态
  const onSwitch = (record: typeof templateList[0]) => {
    dispatchInvokeSceneTemplate.run(
      {
        id: record.id,
        sceneStatus: record.sceneStatus === 0 ? 1 : 0,
      },
      () => {
        setPage((p) => ({ ...p }))
      },
    )
  }
  // 列表操作栏配置
  const [columns] = useColumn({
    _columns: [
      ..._columns,
      {
        key: 'sceneStatus',
        title: '状态',
        render: (status: number, record: typeof templateList[0]) => {
          return <Switch checked={!!status} onChange={() => onSwitch(record)} />
        },
      },
    ],
    actions: ['overview', 'edit', 'delete'],
    fixed: 'right',
    onClick: onActions,
    width: 120,
  })
  // 点击新增
  const onAdd = () => {
    navigate(location.pathname + '/1')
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
                  创建场景模板
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={templateList}
        current={page.pageNum}
        total={total}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading || dispatchInvokeSceneTemplate.loading}
      />
    </Main>
  )
}
export default SceneTemplateManage
