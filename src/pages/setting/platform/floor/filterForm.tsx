/*
 * @Author: liuyue
 * @Date: 2023-02-06 16:27:59
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-19 18:01:04
 * @Description: 查询表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Form, Button, FuncButton, NewTitle } from '@/components'
import { Input, Select } from 'antd'
import type { FormInstanceType } from '@/components/form/type'
import { withImport } from '@/hoc'
import { useApi } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
const Import = withImport(<Button type="primary">导入</Button>)
const FilterForm: React.FC<{
  onSearch?: (values: any) => void
  onAdd?: (values: any) => void
  projectOptions: any[]
  form?: FormInstanceType
  fetchList: () => void
}> = ({ onAdd, fetchList, onSearch, projectOptions, form }) => {
  const { t } = useTranslation('platform')
  const { useFetchFloorTreeApi } = useApi('Common')
  const { buildingOptions, fetchFloorTreeOptions } = useFetchFloorTreeApi()
  const [selProject, setSelProject] = useState()
  useEffect(() => {
    if (selProject) {
      fetchFloorTreeOptions({
        projectId: selProject,
      })
    }
  }, [fetchFloorTreeOptions, selProject])
  const onValuesChange = useCallback(
    (value) => {
      setSelProject(value)
      if (form) {
        form.setFieldsValue({
          buildingId: undefined,
        })
      }
    },
    [form],
  )
  return (
    <div>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['import', 'add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={onAdd}>
                  {t('$新增$')}
                </Button>
              ),
              import: <Import module="floor" icon="import" onSuccess={fetchList} />,
            }}
          />
        }
      >
        <Form form={form} width="auto" layoutMode="inline">
          <Form.Item name="projectId">
            <Select
              placeholder={t('$请选择项目$')}
              style={{
                width: 180,
              }}
              allowClear
              options={projectOptions}
              showSearch
              optionFilterProp="label"
              onChange={onValuesChange}
            />
          </Form.Item>
          <Form.Item name="buildingId">
            <Select
              placeholder={t('$请选择楼栋$')}
              style={{
                width: 180,
              }}
              options={buildingOptions}
            />
          </Form.Item>
          <Form.Item name="searchKey">
            <Input
              placeholder={t('$请输入项目或楼栋编号$')}
              style={{
                width: 180,
              }}
            />
          </Form.Item>
        </Form>
        <Button type="primary" icon="search" onClick={onSearch}>
          {t('$搜索$')}
        </Button>
      </NewTitle>
    </div>
  )
}
export default FilterForm
