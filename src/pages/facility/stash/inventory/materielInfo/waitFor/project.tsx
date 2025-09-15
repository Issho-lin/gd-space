/*
 * @Author: linqibin
 * @Date: 2023-08-21 15:48:38
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-21 16:01:55
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { SelectWithCache } from '@/components'
import { useApi } from '@/hooks'
import { useEffect } from 'react'

interface IProps {
  value?: number
  onChange?: (v: number) => void
}

const Project: React.FC<IProps> = ({ value, onChange }) => {
  // 项目
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  return (
    <SelectWithCache
      style={{ width: 200, marginRight: 10 }}
      options={projectOptions}
      value={value}
      onChange={onChange}
      initValue={true}
      resetStyle={true}
      cacheKey="selectedCache-StandardMaterialProject"
    />
  )
}
export default Project
