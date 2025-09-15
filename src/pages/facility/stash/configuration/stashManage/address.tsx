/*
 * @Author:liuyue
 * @Date: 2023-07-06 09:14:52
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-11 09:26:01
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useState, useCallback, useEffect } from 'react'
import { useApi } from '@/hooks'
import { Cascader } from 'antd'

const Address: React.FC<{
  projectId?: number
  onChange?: (value: any, selectedOptions?: any[]) => void
  selectValue?: any
  originProjectId?: number
}> = ({ onChange, projectId, selectValue, originProjectId }) => {
  const { useFetchBuildingOptionsApi, useFetchHouseOptionsApi } = useApi('Common')
  const { buildingOptions, fetchBuildingOptions } = useFetchBuildingOptionsApi()
  const { fetchHouseOptions } = useFetchHouseOptionsApi()

  const [options, setOptions] = useState<any>()
  const [value, setValue] = useState<any>()

  useEffect(() => {
    if (projectId) {
      fetchBuildingOptions({
        projectId,
      })
    }
  }, [fetchBuildingOptions, projectId])

  useEffect(() => {
    if (buildingOptions) {
      setOptions(
        buildingOptions?.map((item) => ({
          ...item,
          isLeaf: false,
        })),
      )
    }
  }, [buildingOptions])

  const loadData = useCallback(
    async (selectedOptions) => {
      const targetOption = selectedOptions[selectedOptions.length - 1]
      targetOption.loading = true
      const res = await fetchHouseOptions({
        buildingId: targetOption.value,
      })
      targetOption.loading = false
      if (res) {
        targetOption.children = res
        setOptions([...options])
      }
    },
    [fetchHouseOptions, options],
  )

  const onCascadeChange = useCallback(
    (v, selectedOptions) => {
      setValue(v)
      onChange?.(v, selectedOptions)
    },
    [onChange],
  )

  //回显
  const setData = useCallback(
    async (v) => {
      if (v?.[0]) {
        const res = await fetchHouseOptions({
          buildingId: v?.[0],
        })
        if (res) {
          const a = buildingOptions
          a.forEach((item: any) => {
            if (item.value === v?.[0]) {
              item.children = res
            }
          })
          setOptions([...a])
        }
      }
    },
    [buildingOptions, fetchHouseOptions],
  )

  useEffect(() => {
    if (selectValue) {
      setValue(selectValue)
      setData(selectValue)
    }
  }, [selectValue, setData])

  useEffect(() => {
    if (projectId !== originProjectId) {
      setValue(undefined)
      setData(undefined)
    }
  }, [originProjectId, projectId, setData])

  return (
    <Cascader
      options={options}
      loadData={loadData}
      placeholder="请选择仓库地址"
      onChange={onCascadeChange}
      disabled={!projectId}
      changeOnSelect={true}
      value={value}
    />
  )
}

export default Address
