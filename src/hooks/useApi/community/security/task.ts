/*
 * @Author: liuyue
 * @Date: 2022-04-07 15:35:57
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 14:53:44
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { SecurityTask } from '@/api/community'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useTaskEquipmentAPi() {
  const [taskEquipmentList, setTaskEquipmentList] = useState([])

  const fetchTaskEquipmentList = useCallback(
    async (params: SecurityTask.FetchTaskEquipmentParams) => {
      try {
        const res: any = await SecurityTask.fetchTaskEquipmentApi(params)
        const { code, data } = res
        if (code === 200) {
          setTaskEquipmentList(data)
        }
      } catch (err) {}
    },
    [],
  )

  return {
    taskEquipmentList,
    fetchTaskEquipmentList,
  }
}

export function useTaskEquipmentSearchAPi() {
  const [taskEquipmentSearchList, setTaskEquipmentSearchList] = useState([])

  const { run: fetchTaskEquipmentSearchList, loading } = useRequest(
    async (params: SecurityTask.FetchTaskEquipmentParams) => {
      try {
        const res: any = await SecurityTask.fetchTaskEquipmentApi(params)
        const { code, data } = res
        if (code === 200) {
          setTaskEquipmentSearchList(data)
        }
      } catch (err) {}
    },
    { manual: true }
  )

  return {
    taskEquipmentSearchList,
    fetchTaskEquipmentSearchList,
    loading
  }
}

export function useTaskEmployeeAPi() {
  const [taskEmployeeList, setTaskEmployeeList] = useState<any[]>([])

  const fetchTaskEmployeeList = useCallback(
    async (params: SecurityTask.FetchTaskEmployeeParams) => {
      try {
        const res: any = await SecurityTask.fetchTaskEmployeeApi(params)
        const { code, data } = res
        if (code === 200) {
          setTaskEmployeeList(data)
        }
      } catch (err) {}
    },
    [],
  )

  return {
    taskEmployeeList,
    fetchTaskEmployeeList,
  }
}

export function useVideoCheckStandardAPi() {
  const [standardsOptions, setStandardsOptions] = useState<any[]>([])

  const fetchStandardsOptions = useCallback(
    async (params: SecurityTask.FetchVideoCheckStandardParams) => {
      try {
        const res: any = await SecurityTask.fetchVideoCheckStandardApi(params)
        const { code, data } = res
        if (code === 200) {
          data.forEach((item: any, idx: number) => {
            const childNodes = item.child
            if (childNodes) {
              childNodes.forEach((c: any, cidx: number) => {
                const lastNodes = c.child
                if (lastNodes) {
                  delete data[idx].child[cidx].child
                }
              })
            }
          })

          setStandardsOptions(data)
        }
      } catch (err) {}
    },
    [],
  )

  return {
    standardsOptions,
    fetchStandardsOptions,
  }
}

export function useAddTaskAPi() {
  const { run: dispatchAddTask, loading } = useRequest(
    async (params: SecurityTask.AddTaskParams, onSuccess?: () => void) => {
      try {
        const res = await SecurityTask.dispatchAddTaskApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )
  return {
    dispatchAddTask,
    loading
  }
}

export function useTaskListAPi() {
  const [total, setTotal] = useState(0)
  const [taskList, setTaskList] = useState<any[]>([])

  const { run: fetchTaskList, loading } = useRequest(async (params: SecurityTask.FetchTaskListParams) => {
    try {
      const res = await SecurityTask.fetchTaskListApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setTaskList(data.data)
      }
    } catch (err) {}
  }, { manual: true })

  return {
    total,
    taskList,
    fetchTaskList,
    loading
  }
}

export function useModifyParkApi() {
  const { run: dispatchTaskChange, loading } = useRequest(
    async (params: SecurityTask.taskChangeParams, onSuccess?: () => void) => {
      try {
        const res = await SecurityTask.taskChangeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )

  return {
    dispatchTaskChange,
    loading
  }
}

export function useDeleteTaskApi() {
  const dispatchDeleteTask = useCallback(async (params: { id: number }, onSuccess?: () => void) => {
    try {
      const res = await SecurityTask.deleteTaskApi(params)
      const { code } = res
      if (code === 200) {
        onSuccess?.()
      }
    } catch (err) {}
  }, [])

  return {
    dispatchDeleteTask,
  }
}

export function useTaskDetailAPi() {
  const [taskDetailInfo, setTaskDetailInfo] = useState<any>([])
  const [deviceList, setDeviceList] = useState<any>([])
  const [cycleInfo, setCycleInfo] = useState<any>([])
  const [executorList, setExecutorList] = useState<any>([])

  const { run: fetchTaskDetailInfo, loading } = useRequest(async (params: SecurityTask.FetchTaskDetailParams) => {
    try {
      const res: any = await SecurityTask.fetchTaskDetailApi(params)
      const { code, data } = res
      if (code === 200) {
        setTaskDetailInfo(data)
        setDeviceList(data.deviceList)
        setCycleInfo(data.cycleInfo)
        setExecutorList(data.executorList)
      }
    } catch (err) {}
  }, { manual: true })

  return {
    taskDetailInfo,
    deviceList,
    cycleInfo,
    fetchTaskDetailInfo,
    executorList,
    loading
  }
}

export function useDeleteDeviceApi() {
  const dispatchDeleteDevice = useCallback(
    async (params: { id: number }, onSuccess?: () => void) => {
      try {
        const res = await SecurityTask.deleteDeviceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  return {
    dispatchDeleteDevice,
  }
}

export function useUpdateTaskAPi() {
  const { run: dispatchUpdateTask, loading } = useRequest(
    async (params: SecurityTask.UpdateTaskParams, onSuccess?: () => void) => {
      try {
        const res = await SecurityTask.dispatchUpdateTaskApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )
  return {
    dispatchUpdateTask,
    loading
  }
}
