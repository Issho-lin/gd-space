/*
 * @Author: linqibin
 * @Date: 2023-05-26 11:54:32
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-19 11:17:09
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Project as ProjectApi } from '@/api/setting'
import { useQuery } from '@tanstack/react-query'

export default function useProject(queryKey: string[]) {
  return useQuery(queryKey, async () => {
    const res = await ProjectApi.fetchProjectListApi()
    const { data } = res
    if (Array.isArray(data)) {
      return data.map((item) => ({
        label: item.projectName,
        value: item.projectId,
        extra: item.projectCode,
      }))
    }
    return []
  })
}
