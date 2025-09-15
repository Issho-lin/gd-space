/*
 * @Author: linqibin
 * @Date: 2024-07-01 10:58:21
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-11 11:32:43
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import ProjectSelect from '../../common/project'
import { useEffect, useReducer, useState } from 'react'
import SearchForm from './search'
import { FuncButton, NewTitle, Table } from '@components'
import { Form, Switch } from 'antd'
import { useApi, useColumn } from '@hooks'
import { useNavigate } from 'react-router-dom'
import dayjs from 'dayjs'

const ExceptionDiagnoseRule: React.FC = () => {
  const { useEnergySceneApi } = useApi('EnergyException')
  const {
    getEnergyScenePages,
    pageData,
    pageLoading,
    pageTotal,
    updateEnergySceneStatus,
    deleteEnergyScene,
  } = useEnergySceneApi()

  const navigate = useNavigate()

  const [projectId, setProjectId] = useState<number>()
  const [projectName, setProjectName] = useState<string>()

  const onChangeProject = (id, name) => {
    setProjectId(id)
    setProjectName(name)
  }

  const [form] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    return form.getFieldsValue()
  }, {})

  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  useEffect(() => {
    if (!projectId) {
      return
    }
    getEnergyScenePages({
      projectId,
      ...page,
      ...queryParams,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, projectId, queryParams])

  const onAdd = () => {
    navigate(`${location.pathname}/1?projectId=${projectId}&projectName=${projectName}`)
  }

  // 切换状态
  const onSwitch = (record: (typeof pageData)[0]) => {
    updateEnergySceneStatus(
      {
        sceneId: record.sceneId,
        sceneStatus: record.sceneStatus === 0 ? 1 : 0,
      },
      () => {
        setPage((p) => ({ ...p }))
      },
    )
  }

  const onActions = async (type: string, record: (typeof pageData)[0]) => {
    if (type === 'log') {
      navigate(`${location.pathname}/4?projectId=${projectId}&sceneId=${record.sceneId}`)
    } else if (type === 'edit') {
      navigate(
        `${location.pathname}/2?projectId=${projectId}&projectName=${projectName}&sceneId=${record.sceneId}`,
      )
    } else if (type === 'delete') {
      await deleteEnergyScene({ sceneId: record.sceneId })
      if (page.pageNum > 1 && pageData.length === 1) {
        setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
      } else {
        setPage((p) => ({ ...p }))
      }
    }
  }

  const [columns] = useColumn({
    _columns: [
      { key: 'sceneName', title: '场景名称', ellipsis: true },
      { key: 'sceneDesc', title: '场景描述', ellipsis: true },
      {
        key: 'sceneStatus',
        title: '状态',
        render: (status: number, record: (typeof pageData)[0]) => {
          return <Switch checked={!!status} onChange={() => onSwitch(record)} />
        },
      },
      {
        key: 'updateTime',
        title: '更新时间',
        render: (v: string) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
      },
    ],
    actions: ['edit', 'log', 'delete'],
    fixed: 'right',
    width: 120,
    onClick: onActions,
  })

  return (
    <Main>
      <ProjectSelect value={projectId} onChange={onChangeProject} />
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={onAdd} />}>
        <SearchForm form={form} onSearch={onSearch} />
      </NewTitle>
      <Table
        order
        rowKey="sceneId"
        columns={columns}
        dataSource={pageData}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={pageTotal}
        loading={pageLoading}
      />
    </Main>
  )
}
export default ExceptionDiagnoseRule
