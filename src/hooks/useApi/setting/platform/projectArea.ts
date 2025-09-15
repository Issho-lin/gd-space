/*
 * @Author: linqibin
 * @Date: 2023-12-01 10:42:42
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-09 14:53:15
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { ProjectArea } from '@/api/setting'
import { useRequest } from 'ahooks'
import { useCallback, useEffect, useMemo, useState } from 'react'

export function useProjectAreaApi() {
  const [total, setTotal] = useState(0)
  const [projectAreaPages, setProjectAreaPages] = useState<ProjectArea.ResProjectAreaPages[]>([])
  const { run: getProjectAreaPages, loading } = useRequest(
    async (params: ProjectArea.ReqProjectAreaPages) => {
      try {
        const res = await ProjectArea.getProjectAreaPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setProjectAreaPages(data.data)
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const addProjectArea = useRequest(
    async (params: ProjectArea.ReqAddProjectArea, onSuccess?: VoidFunction) => {
      try {
        const res = await ProjectArea.addProjectAreaApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const editProjectArea = useRequest(
    async (params: ProjectArea.ReqEditProjectArea, onSuccess?: VoidFunction) => {
      try {
        const res = await ProjectArea.editProjectAreaApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const deleteProjectArea = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await ProjectArea.deleteProjectAreaApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  return {
    total,
    projectAreaPages,
    getProjectAreaPages,
    addProjectArea,
    editProjectArea,
    deleteProjectArea,
    loading,
  }
}

export function useProjectAreaList(params?: ProjectArea.ReqProjectAreaList) {
  const [projectAreaList, setProjectAreaList] = useState<ProjectArea.ResProjectAreaList[]>([])
  const getProjectAreaList = useCallback(async (_params: ProjectArea.ReqProjectAreaList) => {
    try {
      const res = await ProjectArea.getProjectAreaListApi(_params)
      const { code, data } = res
      if (code === 200) {
        setProjectAreaList(data)
      } else {
        setProjectAreaList([])
      }
    } catch (error) {}
  }, [])

  useEffect(() => {
    if (params?.projectId) {
      getProjectAreaList(params)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params?.projectId])

  const projectAreaOptions = useMemo(() => {
    return projectAreaList.map((item) => ({
      value: item.areaCode,
      label: item.areaName,
    }))
  }, [projectAreaList])

  return {
    projectAreaList,
    setProjectAreaList,
    getProjectAreaList,
    projectAreaOptions,
  }
}
