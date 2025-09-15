/*
 * @Author: linqibin
 * @Date: 2024-06-24 10:45:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-24 11:14:04
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Publish } from '@/api/facility'
import { useRequest } from 'ahooks'

export function usePublishApi() {
  const {
    run: getPublishListByPage,
    data: { total = 0, data: publishPages = [] } = {},
    loading: pageLoading,
  } = useRequest(
    async (params: Publish.ReqPublishListByPage) => {
      const res = await Publish.getPublishListByPageApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  const { run: addPublish, loading: addLoading } = useRequest(
    async (params: Publish.ReqAddPublish, onSuccess?: VoidFunction) => {
      const res = await Publish.addPublishApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: editPublish, loading: editLoading } = useRequest(
    async (params: Publish.ReqEditPublish, onSuccess?: VoidFunction) => {
      const res = await Publish.editPublishApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { runAsync: deletePublish, loading: deleteLoading } = useRequest(
    async (params: { id: string }, onSuccess?: VoidFunction) => {
      const res = await Publish.deletePublishApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
      return res
    },
    { manual: true },
  )

  const { runAsync: dispatchPublish, loading: dispatchLoading } = useRequest(
    async (params: Publish.ReqDispatchPublish, onSuccess?: VoidFunction) => {
      const res = await Publish.dispatchPublishApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  return {
    getPublishListByPage,
    total,
    publishPages,
    pageLoading,
    addPublish,
    addLoading,
    editPublish,
    editLoading,
    deletePublish,
    deleteLoading,
    dispatchPublish,
    dispatchLoading,
  }
}

export function useTagApi() {
  const {
    run: getTagListByPage,
    data: { total = 0, data: tagPages = [] } = {},
    loading: tagPageLoading,
  } = useRequest(
    async (params: Publish.ReqTagListByPage) => {
      const res = await Publish.getTagListByPageApi(params)
      const { code, data } = res
      if (code === 200) {
        return data
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  const { run: addTag, loading: addTagLoading } = useRequest(
    async (params: Publish.ReqAddTag, onSuccess?: VoidFunction) => {
      const res = await Publish.addTagApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: editTag, loading: editTagLoading } = useRequest(
    async (params: Publish.ReqEditTag, onSuccess?: VoidFunction) => {
      const res = await Publish.editTagApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { runAsync: deleteTag, loading: deleteLoading } = useRequest(
    async (params: { id: string }, onSuccess?: VoidFunction) => {
      const res = await Publish.deleteTagApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const {
    run: getTagList,
    data: tagList = [],
    loading: tagLoading,
  } = useRequest(
    async (params: Publish.ReqTagList) => {
      const res = await Publish.getTagListApi(params)
      if (res.code === 200) {
        return res.data.map((item) => ({ label: item.tagName, value: item.id, extra: item }))
      }
      return []
    },
    { manual: true },
  )

  return {
    getTagListByPage,
    total,
    tagPages,
    tagPageLoading,
    addTag,
    addTagLoading,
    editTag,
    editTagLoading,
    deleteTag,
    deleteLoading,
    getTagList,
    tagList,
    tagLoading,
  }
}
