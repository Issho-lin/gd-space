/*
 * @Author: liuyue
 * @Date: 2022-02-21 08:40:22
 * @LastEditors: linqibin
 * @LastEditTime: 2022-08-10 15:17:21
 * @Description: 查询表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Form, Button, FuncButton, NewTitle } from '@/components'
import { Select } from 'antd'
import type { FormInstanceType } from '@/components/form/type'

const FilterForm: React.FC<{
  onSearch?: (values: any) => void
  onAdd?: (values: any) => void
  projectOptions: any[]
  form?: FormInstanceType
}> = ({ onSearch, onAdd, projectOptions, form }) => {
  return (
    <div>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" onClick={onAdd} icon="add">
                  新增停车场
                </Button>
              ),
            }}
          />
        }
      >
        <Form form={form} width="auto" layoutMode="inline">
          <Form.Item name="projectId">
            <Select
              placeholder="选择项目"
              style={{ width: 180 }}
              allowClear
              options={projectOptions}
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>
        </Form>
        <Button type="primary" onClick={onSearch} icon="search">
          查询
        </Button>
      </NewTitle>
    </div>
  )
}
export default FilterForm
