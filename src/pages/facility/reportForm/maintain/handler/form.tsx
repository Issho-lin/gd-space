/*
 * @Author: linqibin
 * @Date: 2023-08-22 10:17:30
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-30 17:50:33
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Back, FuncButton, Table } from '@/components'
import { Row } from 'antd'
import { DetailColumns } from '../const'
import { useApi, useLocation } from '@/hooks'
import { useEffect, useState } from 'react'
import Main from '@/layouts/main'

const SUB_TITLE_MAP = new Map([
  ['1', '任务总数'],
  ['2', '任务完成数'],
  ['3', '任务未完成数'],
  ['4', '已过期关闭数'],
  ['5', '未过期关闭数'],
])

const MaintainHandlerForm: React.FC = () => {
  const {
    query: { type },
  } = useLocation<{ type: string }>()

  const {
    ReportFormMaintain: { useMaintainHandlerApi },
  } = useApi('Facility')
  const { getMaintainHandlerDetail, maintainHandlerDetail, total, exportMaintainHandlerDetail } =
    useMaintainHandlerApi()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    getMaintainHandlerDetail({
      ...page,
    })
  }, [getMaintainHandlerDetail, page])

  const onExport = () => {
    exportMaintainHandlerDetail({})
  }
  return (
    <Main>
      <Row justify="space-between" align="middle" style={{ paddingBottom: 22 }}>
        <Back dir="rtl" text={SUB_TITLE_MAP.get(type)} />
        <FuncButton code={['export']} onClick={onExport} />
      </Row>
      <Table
        rowKey="id"
        columns={DetailColumns}
        dataSource={maintainHandlerDetail}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
      />
    </Main>
  )
}
export default MaintainHandlerForm
