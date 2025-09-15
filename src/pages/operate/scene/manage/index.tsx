/*
 * @Author: liuyue
 * @Date: 2022-08-22 14:37:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 18:02:26
 * @Description: 场景管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useEffect, useReducer, useState } from 'react'
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import Project from '@/components/form/project'
import { useNavigate } from 'react-router-dom'
import SearchForm from './search'
import { _columns } from './const'
import { useApi, useColumn } from '@/hooks'
import SelectAddMode from './addMode'
import styles from './index.module.less'
import { Switch } from 'antd'
import Main from '@/layouts/main'

const SceneManage: React.FC = () => {
  const navigate = useNavigate()
  // api
  const { useSceneApi } = useApi('Scene')
  const { fetchSceneList, sceneList, total, dispatchDeleteScene, dispatchInvokeScene, loading } =
    useSceneApi()
  //项目
  const [projectId, setProjectId] = useState<number>()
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
  // 点击搜索或重置
  const onSearch = () => {
    updateFilters()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }
  // 切换项目
  const onChangeProject = useCallback((e) => {
    setProjectId(e.value)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [])
  // 列表查询
  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchSceneList({
      projectId,
      ...filters,
      ...page,
    })
  }, [fetchSceneList, filters, page, projectId])

  // 查看
  const onView = (record: any) => {
    navigate(location.pathname + `/3?id=${record.id}`)
  }
  // 编辑
  const onEdit = (record: typeof sceneList[0]) => {
    navigate(location.pathname + `/2?projectId=${record.projectId}&id=${record.id}`)
  }
  // 移除
  const onDelete = (record: typeof sceneList[0]) => {
    dispatchDeleteScene(
      {
        sceneId: record.id,
      },
      () => {
        setPage((p) => {
          if (p.pageNum > 1 && sceneList.length === 1) {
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

  // 表格操作事件
  const onActions = (type: string, record: typeof sceneList[0]) => {
    console.log(type, record)
    switch (type) {
      case 'overview':
        onView(record)
        break
      case 'edit':
        onEdit(record)
        break
      case 'delete':
        onDelete(record)
        break
      default:
        break
    }
  }
  // 切换状态
  const onSwitch = (record: typeof sceneList[0]) => {
    dispatchInvokeScene.run(
      {
        sceneId: record.id,
        sceneStatus: record.sceneStatus === 0 ? 1 : 0,
      },
      () => {
        setPage((p) => ({ ...p }))
      },
    )
  }
  // 表格操作栏配置
  const [columns] = useColumn({
    _columns: [
      ..._columns,
      {
        key: 'sceneStatus',
        title: '状态',
        render: (status: number, record: typeof sceneList[0]) => {
          return <Switch checked={!!status} onChange={() => onSwitch(record)} />
        },
      },
    ],
    actions: ['overview', 'edit', 'delete'],
    fixed: 'right',
    width: 120,
    onClick: onActions,
  })

  // 选择创建场景方式弹窗的显示标记
  const [showAddMode, setShowAddMode] = useState(false)
  // 点击创建场景
  const onAdd = () => {
    setShowAddMode(true)
  }

  return (
    <Main>
      <div className={styles.project}>
        <Project onChange={onChangeProject} />
      </div>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={onAdd}>
                  创建场景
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
        dataSource={sceneList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading || dispatchInvokeScene.loading}
      />
      <SelectAddMode
        visible={showAddMode}
        onCancel={() => setShowAddMode(false)}
        projectId={projectId}
      />
    </Main>
  )
}
export default SceneManage
