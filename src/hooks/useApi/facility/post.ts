/*
 * @Author: linqibin
 * @Date: 2023-05-26 09:31:39
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-23 09:17:50
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Post } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function usePostListApi() {
  const [postList, setPostList] = useState<OptionsType[]>([])
  const fetchPostList = useCallback(async () => {
    try {
      const res = await Post.fetchPostListApi()
      const { code, data } = res
      if (code === 200) {
        setPostList(
          data.map((item) => ({
            label: item.postName,
            value: item.id,
            extra: item,
          })),
        )
      }
    } catch (error) {}
  }, [])
  return {
    postList,
    fetchPostList,
  }
}

export function useEmployeeApi() {
  const [employeeList, setEmployeeList] = useState<OptionsType[]>([])
  const { run: fetchEmployeeList, loading: employeeLoading } = useRequest(async (params: Post.ReqEmployee) => {
    try {
      const res = await Post.fetchEmployeeListApi(params)
      const { code, data } = res
      if (code === 200) {
        setEmployeeList(
          data.employees.map((item) => ({
            label: item.employeeName,
            value: item.employeeId,
            code: item.employeeCode,
          })),
        )
      }
    } catch (error) {}
  }, { manual: true })

  const { run: fetchEmployeeRelUser, loading: employeeRelLoading } = useRequest(async (params: Post.ReqEmployeeRelUser) => {
    try {
      const res = await Post.fetchEmployeeRelUserApi(params)
      const { code, data } = res
      if (code === 200) {
        const ary =
          data?.map((item: any) => ({
            label: item?.employeeName,
            value: item?.employeeId,
            code: item?.employeeCode,
          })) || []

        setEmployeeList(ary as any)
      }
    } catch (error) {}
  }, { manual: true })

  return {
    employeeList,
    employeeLoading,
    employeeRelLoading,
    fetchEmployeeList,
    fetchEmployeeRelUser,
  }
}

export function usePostManageApi() {
  const [total, setTotal] = useState(0)
  const [postPage, setPostPage] = useState([])

  const [postLevelOptions, setPostLevelOptions] = useState([])
  const [postOptions, setPostOptions] = useState<OptionsType<any>[]>([])
  const [allPostOptions, setAllPostOptions] = useState([])

  const fetchPostPage = useRequest(
    async (params: Post.PostPageParams) => {
      try {
        const res: any = await Post.fetchPostPageApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setPostPage(data.data)
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const fetchPostLevel = useCallback(async () => {
    try {
      const res: any = await Post.fetchPostLevelApi()
      const { code, data } = res
      if (code === 200) {
        setPostLevelOptions(
          data.map((item: { levelName: any; id: any }) => ({
            label: item.levelName,
            value: item.id,
          })),
        )
      }
    } catch (error) {}
  }, [])

  const fetchPostOption = useCallback(async (params: { postLevel: number }) => {
    try {
      const res: any = await Post.fetchPostOptionApi(params)
      const { code, data } = res
      if (code === 200) {
        setPostOptions(
          data.map((item: { postName: any; id: any }) => ({
            label: item.postName,
            value: item.id,
          })),
        )
      }
    } catch (error) {}
  }, [])

  const fetchAllPostOption = useCallback(async () => {
    try {
      const res: any = await Post.fetchPostOptionApi({})
      const { code, data } = res
      if (code === 200) {
        setAllPostOptions(
          data.map((item: { postName: any; id: any }) => ({
            label: item.postName,
            value: item.id,
          })),
        )
      }
    } catch (error) {}
  }, [])

  const addOrUpdataPost = useRequest(
    async (params: Post.AddOrUpdataPostParams, onSuccess?: VoidFunction) => {
      try {
        const res: any = await Post.addOrUpdataPostApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const relEmployeePost = useCallback(
    async (params: Post.RelEmployeePostParams, onSuccess?: VoidFunction) => {
      try {
        const res: any = await Post.relEmployeePostApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  return {
    total,
    postPage,
    fetchPostPage,
    postLevelOptions,
    fetchPostLevel,
    addOrUpdataPost,
    postOptions,
    fetchPostOption,
    relEmployeePost,
    allPostOptions,
    fetchAllPostOption,
  }
}

export function usePostEmployee() {
  const [postEmployeeList, setPostEmployeeList] = useState([])
  const [postEmployeeTotal, setPostEmployeeTotal] = useState(0)

  const { run: fetchPostEmployeeList, loading: postEmployeeLoading } = useRequest(async (params: Post.EmployeePageParams) => {
    try {
      const res: any = await Post.fetchEmployeePageApi(params)
      const { code, data } = res
      if (code === 200) {
        setPostEmployeeTotal(data.total)
        setPostEmployeeList(data.data)
      }
    } catch (error) {}
  }, { manual: true })

  const [employeeList, setEmployeeList] = useState([])
  const [employeeRelPostList, setEmployeeRelPostList] = useState([])
  const [employeeSearchList, setEmployeeSearchList] = useState([])
  const { run: fetchEmployeeList, loading: employeeListLoading } = useRequest(async () => {
    try {
      const res = await Post.fetchEmployeeRelUserApi({})
      const { code, data } = res
      if (code === 200) {
        const ary =
          data?.map((item: any) => ({
            label: item?.employeeName,
            value: item?.employeeId,
            employeeCode: item?.employeeCode,
          })) || []

        setEmployeeList(ary as any)
      }
    } catch (error) {}
  }, { manual: true })

  const { run: fetchSearchEmployeeList, loading: employeeSearchLoading } = useRequest(async (params: Post.EmployeeParams) => {
    try {
      const res = await Post.fetchEmployeeRelUserApi(params)
      const { code, data } = res
      if (code === 200) {
        const ary =
          data?.map((item: any) => ({
            label: item?.employeeName,
            value: item?.employeeId,
            employeeCode: item?.employeeCode,
          })) || []
        setEmployeeSearchList(ary as any)
      }
    } catch (error) {}
  }, { manual: true })

  const { run: fetchEmployeeRelPostList, loading: employeeRelLoading } = useRequest(async (params: Post.EmployeeParams) => {
    try {
      const res: any = await Post.fetchEmployeeApi(params)
      const { code, data } = res
      if (code === 200) {
        setEmployeeRelPostList(
          data.employees?.map((item: any) => ({
            label: item?.employeeName,
            value: item?.employeeId,
            employeeCode: item?.employeeCode,
            relId: item?.relId,
          })) || [],
        )
      }
    } catch (error) {}
  }, { manual: true })

  const postEmployee = useRequest(
    async (params: Post.PostEmployeeParams, onSuccess: () => void) => {
      try {
        const res: any = await Post.postEmployeeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const removeRelEmployee = useCallback(
    async (params: { relId: number }, onSuccess: () => void) => {
      try {
        const res: any = await Post.removeRelEmployeeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess()
        }
      } catch (error) {}
    },
    [],
  )

  return {
    postEmployeeList,
    postEmployeeTotal,
    postEmployeeLoading,
    fetchPostEmployeeList,
    employeeList,
    employeeListLoading,
    fetchEmployeeList,
    employeeSearchList,
    employeeSearchLoading,
    fetchSearchEmployeeList,
    employeeRelPostList,
    employeeRelLoading,
    fetchEmployeeRelPostList,
    postEmployee,
    removeRelEmployee,
  }
}
