/*
 * @Author: linqibin
 * @Date: 2021-12-01 16:36:20
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-11 09:29:08
 * @Description: 项目数据api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { Project } from '@/api/setting'
import { useRequest } from 'ahooks'

export function useProjectApi() {
  const [projectList, setProjectList] = useState<Project.ListType[]>([])
  const [imagePath, setImagePath] = useState<string>('')
  const [total, setTotal] = useState(0)
  const [projectOptions, setProjectOptions] = useState<OptionsType[]>([])
  const { run: fetchProjectList, loading } = useRequest(
    async (params: Project.FetchListParams) => {
      try {
        const res: any = await Project.fetchProjectListApi(params)
        const { code, data, ext } = res
        if (code === 200) {
          setProjectList(
            data.data.map((item) => ({
              ...item,
              key: item.projectId,
            })),
          )
          setProjectOptions(
            data.data.map((item) => ({
              value: item.projectId,
              label: item.projectName,
              code: item.projectCode,
            })),
          )
          setTotal(data.total)
          setImagePath(ext)
        }
      } catch (err) {}
    },
    { manual: true },
  )
  const { run: dispatchAddOrUpdateProject, loading: confirmLoading } = useRequest(
    async (params: Project.AddOrUpdateParams, config?: { onSuccess?: () => void }) => {
      try {
        let dispatch = Project.dispatchAddProjectApi
        if (params.projectId) {
          dispatch = Project.dispatchUpdateProjectApi
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          config?.onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )
  const dispatchDeleteProject = useCallback(
    async (params: Project.DeleteParams, onSuccess?: () => void) => {
      try {
        const res = await Project.dispatchDeleteProjectApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  const dispatchInvokeProject = useCallback(
    async (params: Project.InvokeParams, config?: { onSuccess?: () => void }) => {
      try {
        const res = await Project.dispatchInvokeProjectApi(params)
        const { code } = res
        if (code === 200) {
          config?.onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    loading,
    total,
    imagePath,
    projectList,
    projectOptions,
    fetchProjectList,
    dispatchAddOrUpdateProject,
    dispatchDeleteProject,
    dispatchInvokeProject,
    confirmLoading,
  }
}

export function useProjectDetailApi() {
  const [detail, setDetail] = useState<Project.ProjectDetailType>()

  const fetchProjectDetail = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await Project.fetchProjectDetailApi(params)
      const { code, data } = res
      if (code === 200) {
        setDetail(data)
        return data
      }
    } catch (error) {}
  }, [])

  return {
    detail,
    fetchProjectDetail,
  }
}

export function useProjectEmployeeListAPi() {
  const [projectAllAuthList, setProjectAllAuthList] = useState<any[]>([])
  const [projectAuthList, setProjectAuthList] = useState<any[]>([])

  const { run: fetchProjectEmployeeList, loading } = useRequest(
    async (params: Project.ProjectEmployeeParams) => {
      try {
        const res: any = await Project.fetchProjectEmployeeApi(params)
        const { code, data } = res
        if (code === 200) {
          if (params.type === 1) {
            setProjectAuthList(data)
            return
          }
          if (params.type === 2) {
            setProjectAllAuthList(data)
            return
          }
        }
      } catch (err) {}
    },
    { manual: true },
  )

  return {
    projectAllAuthList,
    projectAuthList,
    fetchProjectEmployeeList,
    loading,
  }
}

export function useProjectEmployeeSearchListAPi() {
  const [projectAllAuthSearchList, setProjectAllAuthSearchList] = useState<any[]>([])

  const { run: fetchProjectEmployeeSearchList, loading } = useRequest(
    async (params: Project.ProjectEmployeeParams) => {
      try {
        const res: any = await Project.fetchProjectEmployeeApi(params)
        const { code, data } = res
        if (code === 200) {
          setProjectAllAuthSearchList(data)
        }
      } catch (err) {}
    },
    { manual: true },
  )

  return {
    projectAllAuthSearchList,
    fetchProjectEmployeeSearchList,
    setProjectAllAuthSearchList,
    loading,
  }
}

export function useAddProjectEmployeeApi() {
  const addProjectEmployee = useCallback(
    async (params: Project.AddProjectEmployeeParams, onSuccess?: () => void) => {
      try {
        const res = await Project.dispatchAddProjectEmployeeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  return {
    addProjectEmployee,
  }
}

export function useDeleteProjectEmployeeApi() {
  const deleteProjectEmployee = useCallback(
    async (params: Project.DeleteProjectEmployeeParams, onSuccess?: () => void) => {
      try {
        const res = await Project.dispatchDeleteProjectEmployeeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  return {
    deleteProjectEmployee,
  }
}

export function useProjectBusinessApi() {
  const [projectBusinessList, setProjectBusinessList] = useState<Project.ListType[]>([])
  const [total, setTotal] = useState(0)
  const [projectBusinessStatic, setProjectBusinessStatic] = useState<any>()
  const { run: fetchProjectBusinessList, loading } = useRequest(
    async (params: Project.FetchListParams) => {
      try {
        const res: any = await Project.fetchProjectBusinessListApi(params)
        const { code, data } = res
        if (code === 200) {
          setProjectBusinessList(data.data)
          setTotal(data.total)
        }
      } catch (err) {}
    },
    { manual: true },
  )
  const { run: dispatchAddProjectBusiness } = useRequest(
    async (params: Project.AddProjectBusinessParams, config?: { onSuccess?: () => void }) => {
      try {
        const res = await Project.dispatchAddProjectBusinessApi(params)
        const { code } = res
        if (code === 200) {
          config?.onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )
  const { run: dispatchUpdateProjectBusiness } = useRequest(
    async (params: Project.UpdateProjectBusinessParams, config?: { onSuccess?: () => void }) => {
      try {
        const res = await Project.dispatchUpdateProjectBusinessApi(params)
        const { code } = res
        if (code === 200) {
          config?.onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )
  const dispatchDeleteProjectBusiness = useCallback(
    async (params: Project.DeleteProjectBusinessParams, onSuccess?: () => void) => {
      try {
        const res = await Project.dispatchDeleteProjectBusinessApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  const { run: fetchProjectBusinessStatic, loading: proBusLoading } = useRequest(
    async (params: { projectId: number }) => {
      try {
        const res: any = await Project.fetchProjectBusinessStaticApi(params)
        const { code, data } = res
        if (code === 200) {
          setProjectBusinessStatic(
            data?.map((item) => {
              return {
                label: item?.constantsName,
                value: item?.amount,
              }
            }),
          )
        }
      } catch (err) {}
    },
    { manual: true },
  )
  return {
    loading,
    total,
    projectBusinessList,
    proBusLoading,
    projectBusinessStatic,
    fetchProjectBusinessList,
    dispatchAddProjectBusiness,
    dispatchUpdateProjectBusiness,
    dispatchDeleteProjectBusiness,
    fetchProjectBusinessStatic,
  }
}

export function useProjectInfo() {
  const { runAsync: getProjectInfo, data: projectInfo } = useRequest(
    async (params: { projectId: number }) => {
      const res = await Project.getProjectInfoApi(params)
      if (res.code === 200) {
        return res.data
      }
    },
    { manual: true },
  )
  return {
    getProjectInfo,
    projectInfo,
  }
}
