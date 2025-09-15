/*
 * @Author: linqibin
 * @Date: 2023-06-27 17:08:16
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-12 15:44:53
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, FuncButton, NewTitle, Table } from '@/components'
import { _columns } from './const'
import { useApi, useLocation } from '@/hooks'
import { useEffect, useState } from 'react'
// import { history } from 'umi'
import Main from '@/layouts/detail'
import { WORK_ORDER_TYPE } from '@/pages/facility/workOrder/common/const'

const WorkOrderPool: React.FC = () => {
  const {
    WorkOrderPool: { useWorkOrderPoolApi },
  } = useApi('Facility')
  const { getWorkOrderPoolPages, total, workOrderPool, loading } = useWorkOrderPoolApi()

  const { useExceptionWorkOrderReportApi } = useApi('EnergyReport')
  const { exportEnergyExceptionWorkOrder, exportLoading } = useExceptionWorkOrderReportApi()

  const { query } = useLocation()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    getWorkOrderPoolPages({
      ...page,
      ...(query as any),
      typeCode: WORK_ORDER_TYPE.ENERGY_ORDER,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, query])

  const onExport = () => {
    exportEnergyExceptionWorkOrder({
      ...query,
      typeCode: WORK_ORDER_TYPE.ENERGY_ORDER,
      subTab:
        query.subType === 'finished'
          ? '已完成工单报表'
          : query.subType === 'unfinished'
          ? '未完成工单报表'
          : '全部工单报表',
    })
  }

  return (
    <Main
      title={
        query.subType === 'finished'
          ? '已完成工单'
          : query.subType === 'unfinished'
          ? '未完成工单'
          : '全部工单'
      }
    >
      <NewTitle>
        <FuncButton
          code={['export']}
          render={{
            export: (
              <Button type="primary" icon="export" onClick={onExport} loading={exportLoading}>
                导出
              </Button>
            ),
          }}
        />
      </NewTitle>
      <Table
        rowKey="id"
        order
        columns={_columns}
        dataSource={workOrderPool}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
    </Main>
  )
}
export default WorkOrderPool
