/*
 * @Author: linqibin
 * @Date: 2023-05-22 10:45:23
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-29 11:04:19
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { Classes } from '@/api/facility'
import { useRequest } from 'ahooks'

export function useClassesApi() {
  const [total, setTotal] = useState(0)
  const [classesPages, setClassesPages] = useState<Classes.ResClasses[]>([])
  /** 查询班次列表-分页 */
  const { run: fetchClassesPages, loading } = useRequest(async (params: Classes.ReqClassesPage) => {
    try {
      const res = await Classes.fetchClassesPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setClassesPages(data.data)
      }
    } catch (error) {}
  }, { manual: true })
  /** 新增班次 */
  const dispatchAddClasses = useRequest(
    async (params: Classes.ReqAddClasses, onSuccess?: VoidFunction) => {
      try {
        const res = await Classes.addClassesApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 编辑班次 */
  const dispatchEditClasses = useRequest(
    async (params: Classes.ReqUpdateClasses, onSuccess?: VoidFunction) => {
      try {
        const res = await Classes.updateClassesApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 删除班次 */
  const dispathcDeleteClasses = useCallback(
    async (params: Classes.ReqDeleteClasses, onSuccess?: VoidFunction) => {
      try {
        const res = await Classes.deleteClassesApi(params)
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
    loading,
    classesPages,
    fetchClassesPages,
    dispatchAddClasses,
    dispatchEditClasses,
    dispathcDeleteClasses,
  }
}

/** 查询班次列表 */
export function useClassesList() {
  const [classesList, setClassesList] = useState<OptionsType<Classes.ResClasses>[]>([])
  const fetchClassesList = useCallback(async (params: Classes.ReqClassesList) => {
    try {
      const res = await Classes.fetchClassesListApi(params)
      const { code, data } = res
      if (code === 200) {
        setClassesList(
          data.map((item) => ({
            label: item.classesName,
            value: item.id,
            extra: item,
          })),
        )
      }
    } catch (error) {}
  }, [])
  return {
    classesList,
    fetchClassesList,
  }
}
