/*
 * @Author: linqibin
 * @Date: 2022-01-17 10:24:53
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-08 16:10:27
 * @Description: 查询表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback } from 'react'
import { Form, FuncButton, Button, Query, Select, NewTitle } from '@/components'
import { TreeSelect } from 'antd'
import { ClientRegisterType } from './const'
import type { FormInstanceType } from '@/components/form/type'

const FilterForm: React.FC<{
  onSearch?: (values: any) => void
  onAdd?: (code: string) => void
  moduleName?: string
  form: FormInstanceType
  tree: any
  buildOptions?: OptionsType[]
  houseOptions?: OptionsType[]
  onProjectChange?: (v: any) => void
  onBuildChange?: (v: any) => void
}> = ({
  onSearch,
  onAdd,
  moduleName,
  tree,
  buildOptions,
  houseOptions,
  onProjectChange,
  onBuildChange,
  form,
}) => {
  // const [form] = Form.useForm()
  const handleSearch = useCallback(() => {
    const values = form.getFieldsValue()
    onSearch?.(values)
  }, [form, onSearch])

  return (
    // <div
    //   style={{
    //     display: 'flex',
    //     justifyContent: 'flex-end',
    //     marginBottom: 16,
    //     position: 'absolute',
    //     right: 20,
    //     top: 16,
    //   }}
    // >
    <NewTitle
      renderOperate={
        <FuncButton
          code={['add']}
          onClick={onAdd}
          render={{
            add:
              moduleName === 'staff' ? (
                <Button type="primary" onClick={() => onAdd?.('add')} icon="add">
                  新增员工
                </Button>
              ) : (
                <Button type="primary" onClick={() => onAdd?.('add')} icon="add">
                  新增住户
                </Button>
              ),
          }}
        />
      }
    >
      <Form form={form} layoutMode="inline">
        {moduleName === 'staff' && (
          <Form.Item name="employeeOrg">
            <TreeSelect
              treeData={tree}
              style={{ width: 200 }}
              placeholder="选择所属组织"
              popupMatchSelectWidth={false}
              showSearch
              allowClear
              treeNodeFilterProp="title"
            />
          </Form.Item>
        )}
        {moduleName === 'client' && (
          <>
            <Form.Item name="projectId">
              <Select
                options={tree}
                style={{ width: 140 }}
                placeholder="选择项目"
                allowClear
                showSearch
                optionFilterProp="children"
                onChange={onProjectChange}
              />
            </Form.Item>
            <Form.Item name="buildingId">
              <Select
                placeholder="选择楼栋"
                style={{ width: 140 }}
                allowClear
                showSearch
                optionFilterProp="label"
                options={buildOptions}
                onChange={onBuildChange}
              />
            </Form.Item>
            <Form.Item name="houseId">
              <Select
                placeholder="选择房屋"
                style={{ width: 140 }}
                allowClear
                showSearch
                optionFilterProp="label"
                options={houseOptions}
              />
            </Form.Item>
            <Form.Item name="registerType">
              <Select
                placeholder="选择来源"
                style={{ width: 140 }}
                allowClear
                options={ClientRegisterType}
              />
            </Form.Item>
          </>
        )}
        <Form.Item name="searchKey">
          <Query placeholder="输入人员姓名或手机号" width={210} />
        </Form.Item>
      </Form>
      <Button type="primary" onClick={handleSearch} icon="search">
        查询
      </Button>
    </NewTitle>
    // </div>
  )
}
export default FilterForm
