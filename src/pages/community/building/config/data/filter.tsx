/*
 * @Author: linqibin
 * @Date: 2022-04-27 17:28:34
 * @LastEditors: linqibin
 * @LastEditTime: 2022-08-10 15:26:27
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Title, Form, Select, Query, Button, FuncButton } from '@/components'
import { EyeInvisibleOutlined, EyeOutlined } from '@ant-design/icons'
import type { FormInstanceType } from '@/components/form/type'

type PropsType = {
  projectOptions: OptionsType[]
  onSearch?: () => void
  form: FormInstanceType
  onPatchHide?: (status: number) => void
}

const FilterForm: React.FC<PropsType> = ({ projectOptions, form, onSearch, onPatchHide }) => {
  return (
    <Title>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="systemProjectId">
          <Select
            options={projectOptions}
            placeholder="选择项目"
            allowClear
            style={{ width: 160 }}
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>
        <Form.Item name="deviceName">
          <Query placeholder="所属设备" style={{ width: 220 }} />
        </Form.Item>
      </Form>
      <FuncButton
        code={['hide']}
        render={{
          hide: (
            <>
              <Button icon={<EyeOutlined />} type="primary" onClick={() => onPatchHide?.(0)}>
                显示
              </Button>
              <Button
                icon={<EyeInvisibleOutlined />}
                type="primary"
                onClick={() => onPatchHide?.(1)}
              >
                隐藏
              </Button>
            </>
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
