/*
 * @Author: linqibin
 * @Date: 2022-04-27 16:18:53
 * @LastEditors: linqibin
 * @LastEditTime: 2022-08-10 15:25:59
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Title, Form, Select, Query, FuncButton, Button } from '@/components'
import type { FormInstanceType } from '@/components/form/type'

type PropsType = {
  projectOptions: OptionsType[]
  onAdd?: () => void
  onSearch?: () => void
  form: FormInstanceType
}

const FilterForm: React.FC<PropsType> = ({ projectOptions, form, onAdd, onSearch }) => {
  return (
    <Title>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="projectId">
          <Select
            options={projectOptions}
            placeholder="选择项目"
            allowClear
            style={{ width: 160 }}
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>
        <Form.Item name="searchKey">
          <Query placeholder="厂商名称、楼控名称" style={{ width: 220 }} />
        </Form.Item>
      </Form>
      <FuncButton
        code={['add']}
        render={{
          add: (
            <Button icon="add" type="primary" onClick={onAdd}>
              新增厂商配置
            </Button>
          ),
        }}
      >
        <Button icon="search" type="primary" onClick={onSearch}>
          查询
        </Button>
      </FuncButton>
    </Title>
  )
}
export default FilterForm
