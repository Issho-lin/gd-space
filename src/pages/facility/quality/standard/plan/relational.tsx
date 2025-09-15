import styles from './relational.module.less'
import MainWithCard from '@/layouts/withCard'
import { Back, Table } from '@/components'
import { useSearchParams } from 'react-router-dom'
import { useApi, useColumn, useFilters } from '@/hooks'
import { useCallback, useEffect, useMemo, useState } from 'react'
import type { checkTargetList } from '@/api/facility/quality/standard'
import { generationMethodOptions } from './const'
const _columns = [
  {
    key: 'targetName',
    title: '指标名称',
    ellipsis: true,
  },
  {
    key: 'checkProfessionClassificationName',
    title: '专业类别',
    ellipsis: true,
  },
  {
    key: 'targetScore',
    title: '指标分值',
    ellipsis: true,
  },
]
const Relational: React.FC = () => {
  const [query] = useSearchParams()
  const id = query.get('id') as string

  const {
    QualityStandard: { useQualityStandardPlanApi },
  } = useApi('Facility')
  const { relationalList, fetchRelationalStandardPlan } = useQualityStandardPlanApi()
  const [tableList, setTableList] = useState<checkTargetList[]>([])
  const [method, setMethod] = useState<1 | 2 | -1>(-1)
  const filtersParams = useMemo(() => {
    return {
      id: +id,
      generationMethod: method === -1 ? undefined : method,
    }
  }, [id, method])
  const fetchList = useCallback(() => {
    if (!filtersParams.id) return
    fetchRelationalStandardPlan.run({
      ...filtersParams,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtersParams])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  useEffect(() => {
    if (!relationalList) return
    console.log(relationalList)
    setTableList(relationalList.checkTargetList)
  }, [relationalList])
  const [filterColumn] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'generationMethod',
        title: '生成任务方式',
        ellipsis: true,
        filters: generationMethodOptions,
        onFilter: (n: 1 | 2) => {
          setMethod(n)
        },
        render: (text: number) => {
          return generationMethodOptions.find((item) => item.value === text)?.label
        },
      },
    ],
  })
  const [columns] = useColumn({
    _columns: filterColumn,
    actions: [],
    width: 180,
  })
  return (
    <MainWithCard
      noGap
      card={
        <div className={styles.tool}>
          <Back dir="rtl" text="计划管理" />
        </div>
      }
      mainClassName={styles.main}
    >
      <div className={styles.content}>
        <div className={styles.MaterielStatic}>
          <div className={styles.item}>
            <p>计划名称:{relationalList?.checkPlanName};</p>
            <p>关联指标总数:{relationalList?.targetTotal};</p>
            <p>指标总数分值:{Number.parseFloat(relationalList?.targetScore + '').toFixed(2)}</p>
          </div>
        </div>
        <Table
          columns={columns}
          dataSource={tableList}
          rowKey="id"
          pagination={false}
          order
          loading={fetchRelationalStandardPlan.loading}
        />
      </div>
    </MainWithCard>
  )
}

export default Relational
