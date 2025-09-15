/*
 * @Author: linqibin
 * @Date: 2024-10-24 11:06:05
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-24 11:18:53
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useState, useCallback } from 'react'
import { useApi } from '@/hooks'
import { Cascader } from 'antd'
import { useProjectStore } from '@store/projects'
// import type { CascaderOptionType, CascaderValueType } from 'antd/lib/cascader'
const ImportForm: React.FC<{
  onChange?: (value: any, selectedOptions?: any[]) => void
}> = ({ onChange }) => {
  const {
    ZoneEnterprise: { useEnterpriseApi },
  } = useApi('Zone')
  const { getEnterprisePagesAsync } = useEnterpriseApi()

  const projectList = useProjectStore((state) => state.projectList)

  const [options, setOptions] = useState(() => {
    return projectList?.map((item) => ({
      ...item,
      isLeaf: false,
    }))
  })
  const loadData = useCallback(
    async (selectedOptions) => {
      const targetOption = selectedOptions[selectedOptions.length - 1]
      targetOption.loading = true
      const res = await getEnterprisePagesAsync({
        projectId: targetOption.value,
        pageNum: 1,
        pageSize: 10000,
      })
      targetOption.loading = false
      if (res.records?.length) {
        targetOption.children = res.records.map((item) => ({
          label: item.enterpriseName,
          value: item.id,
          isLeaf: true,
        }))
      } else {
        targetOption.isLeaf = true
      }
      setOptions([...options])
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [options],
  )
  return (
    <Cascader
      options={options}
      loadData={loadData}
      style={{
        marginBottom: 10,
        width: 386,
      }}
      placeholder="请先选择要导入住户数据所属的项目和企业"
      onChange={onChange}
    />
  )
}
export default ImportForm
