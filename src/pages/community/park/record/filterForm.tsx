/*
 * @Author: liuyue
 * @Date: 2022-02-21 08:40:22
 * @LastEditors: linqibin
 * @LastEditTime: 2025-06-10 15:09:38
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Form, Button, PlateInput, FuncButton, NewTitle } from '@/components'
import { Select, DatePicker } from 'antd'
import type { FormInstanceType } from '@/components/form/type'
import styles from './filterForm.module.less'
import { useCallback, useState } from 'react'
import cx from 'classnames'
import dayjs from 'dayjs'

const FilterForm: React.FC<{
  onSearch?: (values: any) => void
  onExport?: (values: any) => void
  onSync?: () => void
  projectOptions: any[]
  form?: FormInstanceType
  inOrOutShow?: boolean //日期是否包括进出场下拉
  exportLoading?: boolean
  syncLoading?: boolean
  showType3?: boolean //是否显示在场
  allowClear?: boolean //日期是否允许清空
}> = ({
  onSearch,
  onExport,
  projectOptions,
  form,
  inOrOutShow,
  onSync,
  exportLoading,
  syncLoading,
  showType3 = true,
  allowClear = true,
}) => {
  const { RangePicker } = DatePicker
  const [typeSelDisabled, setTypeSelDisabled] = useState(false)

  const handleType = useCallback(
    //日期更改时 如果未空 禁用进出场并重置；有值默认是出场
    (e) => {
      if (!inOrOutShow) return
      if (!e) {
        form?.setFieldsValue({ type: '' })
        setTypeSelDisabled(true)
      } else {
        setTypeSelDisabled(false)
        form?.setFieldsValue({ type: 2 })
      }
    },
    [form, inOrOutShow],
  )

  return (
    <div>
      <NewTitle
        renderOperate={
          <FuncButton
            code={onSync ? ['export', 'sync'] : ['export']}
            render={{
              export: (
                <Button type="primary" onClick={onExport} icon="export" loading={exportLoading}>
                  导出
                </Button>
              ),
              sync: (
                <Button icon="sync" onClick={onSync} loading={syncLoading}>
                  同步
                </Button>
              ),
            }}
          />
        }
      >
        <Form
          form={form}
          width="auto"
          layoutMode="inline"
          className={cx(styles['filter-form'], inOrOutShow ? styles.inOrOutShow : '')}
        >
          <Form.Item name="projectId" className={styles['select-type']}>
            <Select
              placeholder="选择项目"
              style={{ width: 160 }}
              options={projectOptions}
              allowClear
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>

          <Form.Item name="openTime" initialValue={[dayjs().subtract(6, 'day'), dayjs()]}>
            <RangePicker
              style={{ width: 250 }}
              placeholder={['开始日期', '结束日期']}
              onChange={handleType}
              allowClear={allowClear}
            />
          </Form.Item>

          <Form.Item
            name="type"
            style={{ marginLeft: 0, display: inOrOutShow ? 'inline-block' : 'none' }}
            initialValue={1}
          >
            <Select style={{ width: 80 }} disabled={typeSelDisabled}>
              <Select.Option value={1} key={1}>
                进场
              </Select.Option>
              <Select.Option value={2} key={2}>
                出场
              </Select.Option>
              {showType3 && (
                <Select.Option value={3} key={3}>
                  在场
                </Select.Option>
              )}
            </Select>
          </Form.Item>

          <Form.Item name="searchKey">
            <PlateInput placeholder="车牌号" style={{ width: 180 }} />
          </Form.Item>
        </Form>
        <Button type="primary" onClick={onSearch} icon="search">
          搜索
        </Button>
      </NewTitle>
    </div>
  )
}
export default FilterForm
