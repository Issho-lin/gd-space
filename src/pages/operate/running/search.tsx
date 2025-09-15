/*
 * @Author: linqibin
 * @Date: 2023-04-07 15:07:28
 * @LastEditors: liuyue
 * @LastEditTime: 2023-05-06 14:25:17
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { useApi } from '@/hooks'
import { DatePicker } from 'antd'
import { useEffect, useMemo, useState } from 'react'

interface IP {
  form: FormInstanceType
  onSearch?: () => void
}

const SearchForm: React.FC<IP> = ({ form, onSearch }) => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  // api
  const { useSceneApi } = useApi('Scene')
  const { fetchSceneList, sceneList } = useSceneApi()
  //项目
  const [projectId, setProjectId] = useState<number>()

  // 场景查询
  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchSceneList({
      projectId,
      pageNum: 1,
      pageSize: 100000000,
    })
  }, [fetchSceneList, projectId])

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const onReset = () => {
    form.resetFields()
    onSearch?.()
  }

  const sceneOp = useMemo(() => {
    return (
      sceneList?.map((item) => ({
        label: item.sceneName,
        value: item.id,
      })) || []
    )
  }, [sceneList])

  useEffect(() => {
    if (projectOptions?.length === 1) {
      setProjectId(projectOptions[0].value)
      form.setFieldsValue({
        projectId: projectOptions[0].value,
      })
    }
  }, [form, projectOptions])

  return (
    <>
      <Form form={form} layoutMode="inline">
        <Form.Item name="projectId">
          <Select
            options={projectOptions}
            style={{ width: 140 }}
            placeholder="请选择项目"
            onChange={(v: number, opt: any) => {
              console.log(v, opt)
              setProjectId(v)
              form.setFieldsValue({
                sceneId: undefined,
              })
            }}
          />
        </Form.Item>
        <Form.Item name="sceneId">
          <Select options={sceneOp} style={{ width: 140 }} placeholder="请选择场景" />
        </Form.Item>
        {/* <Form.Item name="searchKey">
          <Input style={{ width: 180 }} placeholder="请输入关键字搜索" />
        </Form.Item> */}
        <Form.Item name="time">
          <DatePicker.RangePicker
            style={{ width: 260 }}
            placeholder={['触发起始时间', '触发截止时间']}
          />
        </Form.Item>
      </Form>
      <ButtonSeries>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
        <Button onClick={onReset}>重置</Button>
      </ButtonSeries>
    </>
  )
}
export default SearchForm
