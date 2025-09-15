/*
 * @Author: linqibin
 * @Date: 2022-04-01 15:51:13
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-21 10:36:34
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useState, useCallback } from 'react'
import { useApi } from '@/hooks'
import { Cascader } from 'antd'
// import type { CascaderOptionType, CascaderValueType } from 'antd/lib/cascader'
import { useTranslation } from 'react-i18next'
const ImportForm: React.FC<{
  projectOptions: OptionsType[]
  onChange?: (value: any, selectedOptions?: any[]) => void
}> = ({ projectOptions, onChange }) => {
  const { t } = useTranslation('platform')
  const { useFetchBuildingOptionsApi } = useApi('Common')
  const { fetchBuildingOptions } = useFetchBuildingOptionsApi()
  const [options, setOptions] = useState(() => {
    return projectOptions?.map((item) => ({
      ...item,
      isLeaf: false,
    }))
  })
  const loadData = useCallback(
    async (selectedOptions) => {
      const targetOption = selectedOptions[selectedOptions.length - 1]
      targetOption.loading = true
      const res = await fetchBuildingOptions({
        projectId: targetOption.value,
      })
      targetOption.loading = false
      if (res) {
        targetOption.children = res
        setOptions([...options])
      }
    },
    [fetchBuildingOptions, options],
  )
  return (
    <Cascader
      options={options}
      loadData={loadData}
      style={{
        marginBottom: 10,
        width: 386,
      }}
      placeholder={t('$请先选择要导入住户数据所属的项目和楼栋$')}
      onChange={onChange}
    />
  )
}
export default ImportForm
