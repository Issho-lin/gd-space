/*
 * @Author: linqibin
 * @Date: 2024-01-23 16:38:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-23 16:19:53
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { SubTitle, Table, Drawer } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { useCallback, useEffect, useMemo, useState } from 'react'
import type { updateContent, ResDetailRecordStandardPlan } from '@/api/facility/quality/standard'
const _columns = [
  {
    key: 'updateDataTypeName',
    title: '调增类型',
    ellipsis: true,
  },
  {
    key: 'creatorName',
    title: '调整人',
    ellipsis: true,
  },
  {
    key: 'createTime',
    title: '调整时间',
    ellipsis: true,
  },
]
const _columns2 = [
  {
    key: 'fieldName',
    title: '调整字段',
    ellipsis: true,
  },
  {
    key: 'beforeValue',
    title: '调整前',
    ellipsis: true,
  },
  {
    key: 'afterValue',
    title: '调整后',
    ellipsis: true,
  },
]
interface IProps {
  defaultValues?: any
}
const Record: React.FC<IProps> = ({ defaultValues }) => {
  const {
    QualityStandard: { useQualityStandardPlanApi },
  } = useApi('Facility')
  const { recordPlan, fetchRecordStandardPlan } = useQualityStandardPlanApi()
  const filtersParams = useMemo(() => {
    if (!defaultValues) {
      return {}
    }
    return {
      id: +defaultValues.id,
    }
  }, [defaultValues])
  const fetchList = useCallback(() => {
    if (!filtersParams.id) return
    fetchRecordStandardPlan.run({
      ...filtersParams,
    })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtersParams])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  const [showDetail, setShowDetail] = useState<boolean>(false)
  const [detailList, setDetailList] = useState<updateContent[]>([])
  const onAction = (action: string, record: ResDetailRecordStandardPlan) => {
    if (action === 'detail') {
      setShowDetail(true)
      setDetailList(record?.updateContent)
    }
  }
  const [columns] = useColumn({
    _columns: _columns,
    actions: ['detail'],
    fixed: 'right',
    width: 160,
    onClick: onAction,
  })
  return (
    <>
      <SubTitle style={{ fontSize: 15, marginTop: 20, marginBottom: 20 }}>
        计划名称:{defaultValues.planName}
      </SubTitle>
      <Table columns={columns} dataSource={recordPlan} rowKey="id" pagination={false} order loading={fetchRecordStandardPlan.loading}/>
      <Drawer
        title="调整记录详情"
        open={showDetail}
        onClose={() => setShowDetail(false)}
        width={800}
      >
        <div style={{ margin: '40px 0' }}>
          <Table rowKey="id" columns={_columns2} dataSource={detailList} pagination={false} order />
        </div>
      </Drawer>
    </>
  )
}
export default Record
