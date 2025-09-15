/*
 * @Author: linqibin
 * @Date: 2023-06-27 17:04:28
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-07 10:32:00
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, FuncButton, NewTitle, Select, Table } from '@/components'
import { useApi, useColumn, useFilters } from '@/hooks'
import { useEffect, useState } from 'react'
import StatisCard from '../common/statistics'
import { statisticsData, _columns } from './const'
import { WORK_ORDER_STATUS } from '../common/const'
import SearchForm from './search'

const AlarmWorkOrder: React.FC = () => {
  // 项目
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const [projectId, setProjectId] = useState()

  const [status, setStatus] = useState(-1)

  const [filterColumns] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'expireStatus',
        title: '状态',
        filters: WORK_ORDER_STATUS,
        filterVal: status,
        onFilter: setStatus,
      },
    ],
  })

  const [columns] = useColumn({
    _columns: filterColumns,
    actions: ['detail'],
    fixed: 'right',
    width: 120,
  })

  return (
    <>
      <NewTitle
        renderOperate={
          <Select
            style={{ width: 200 }}
            options={projectOptions}
            value={projectId}
            onChange={setProjectId}
            allowClear
            showSearch
            optionFilterProp="label"
            placeholder="请选择项目"
          />
        }
      />
      <StatisCard data={statisticsData} />
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button icon="add" type="primary">
                  新增工单
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm />
      </NewTitle>
      <Table columns={columns} dataSource={[]} />
    </>
  )
}
export default AlarmWorkOrder
