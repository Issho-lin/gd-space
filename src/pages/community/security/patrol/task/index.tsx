/*
 * @Author: linqibin
 * @Date: 2022-03-29 16:50:54
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 15:00:32
 * @Description: 智能巡更-巡更任务
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './index.module.less'
import { Form, Table, Modal } from '@/components'
import { useCallback, useEffect, useReducer, useState } from 'react'
import { useApi } from '@/hooks'
import FilterForm from './filterForm'
import AddForm from './addForm'
import { TaskDetail } from './taskDetail'
import { useColumns } from './hooks'
import Main from '@/layouts/main'

const SecurityPatrolTask: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { projectOptions, fetchProjectOptions } = useFetchProjectOptionsApi() //项目下拉

  const { useTaskListAPi, useModifyParkApi, useDeleteTaskApi } = useApi('SecurityTask')
  const { taskList, fetchTaskList, total, loading } = useTaskListAPi() //任务列表数据
  const { dispatchTaskChange } = useModifyParkApi() //任务开启关闭
  const { dispatchDeleteTask } = useDeleteTaskApi() //任务删除

  const [filterForm] = Form.useForm()
  // const [filters, setFilters] = useState({})
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [filters, updateFilters] = useReducer(() => {
    return filterForm.getFieldsValue()
  }, {})

  const [showModel, setShowModel] = useState(false)
  const [taskType, setTaskType] = useState('video') //创建的任务类型

  const [showDetail, setShowDetail] = useState(false)
  const [taskId, setTaskId] = useState(undefined)
  const [status, setStatus] = useState<number>()

  //更新列表
  const updataList = useCallback(() => {
    updateFilters()
  }, [])

  //项目下拉
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const [modal, contextHolder] = Modal.useModal()

  //任务开启关闭
  const openChange = useCallback(
    (record: any, checked: boolean) => {
      if (!checked) {
        modal.confirm({
          title: '是否关闭任务?',
          centered: true,
          onOk: () => {
            return new Promise(resolve => {
              dispatchTaskChange({ patrolId: record.id, openFlag: 0 }, () => {
                updataList()
                resolve(true)
              })
            })
          },
        })
      } else {
        dispatchTaskChange({ patrolId: record.id, openFlag: 1 }, () => {
          updataList()
        })
      }
    },
    [dispatchTaskChange, modal, updataList],
  )

  //列表查询
  const handleSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])

  //列表list构建 查询 操作
  const fetchList = useCallback(() => {
    return fetchTaskList({
      ...page,
      ...filters,
      status: status === -1 ? undefined : status,
    })
  }, [fetchTaskList, filters, page, status])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const handleAction = useCallback(
    (type, record) => {
      if (type === 'delete') {
        dispatchDeleteTask(record.id, () => {
          updataList()
        })
        return
      }
      if (type === 'detail') {
        setShowDetail(true)
        setTaskId(record.id)
        return
      }
    },
    [dispatchDeleteTask, updataList],
  )

  //筛选状态
  const onFilter = useCallback((value) => {
    setStatus(value)
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])

  //创建
  const [columns] = useColumns(onFilter, handleAction, openChange)

  //创建弹窗
  const handleAdd = useCallback((key: any) => {
    setTaskType(key)
    setShowModel(true)
  }, [])

  const cancelModel = useCallback(() => {
    setShowModel(false)
  }, [])

  //详情
  const closeTaskDetail = useCallback(() => {
    setShowDetail(false)
    setTaskId(undefined)
  }, [])

  return (
    <Main>
      <div className={styles['security-task']}>
        <FilterForm
          form={filterForm}
          onSearch={handleSearch}
          projectOptions={projectOptions}
          onAdd={handleAdd}
        />
        <Table
          columns={columns}
          dataSource={taskList}
          total={total}
          current={page.pageNum}
          pageSize={page.pageSize}
          onPageChange={setPage}
          rowKey={(record) => record.id}
          scrollX={1300}
          visibility={!showModel}
          loading={loading}
        />
        <AddForm
          visibility={showModel}
          onCancel={cancelModel}
          projectOptions={projectOptions}
          taskType={taskType}
          updataList={updataList}
        />
        <TaskDetail
          visibility={showDetail}
          onClose={closeTaskDetail}
          taskId={taskId}
          projectOptions={projectOptions}
          updataList={updataList}
        />
      </div>
      {contextHolder}
    </Main>
  )
}
export default SecurityPatrolTask
