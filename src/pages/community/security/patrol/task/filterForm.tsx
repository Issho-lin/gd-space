/*
 * @Author: liuyue
 * @Date: 2022-04-06 17:40:22
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-01 15:52:21
 * @Description: 查询表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Form, Button, FuncButton, Query, NewTitle } from '@/components'
import { Select, Menu, Dropdown } from 'antd'
import type { FormInstanceType } from '@/components/form/type'
import { DownOutlined } from '@ant-design/icons'
import { useCallback } from 'react'

const FilterForm: React.FC<{
  onSearch?: (values: any) => void
  onAdd?: any
  projectOptions: any[]
  form?: FormInstanceType
}> = ({ onSearch, onAdd, projectOptions, form }) => {
  const onAddTask = useCallback(
    (type) => {
      const { key } = type
      onAdd(key)
    },
    [onAdd],
  )

  const menu = (
    <Menu onClick={onAddTask}>
      <Menu.Item key="video">创建视频巡更任务</Menu.Item>
      <Menu.Item key="picture">创建图片巡更任务</Menu.Item>
    </Menu>
  )

  return (
    <div>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Dropdown
                  dropdownRender={() => menu}
                  overlayClassName="task-overlay"
                  placement="bottom"
                >
                  <Button type="primary" icon={'add'}>
                    创建巡更任务 <DownOutlined />
                  </Button>
                </Dropdown>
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
          <Form.Item name="searchKey">
            <Query placeholder="巡更任务名称/执行人员" style={{ width: 240 }} />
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
