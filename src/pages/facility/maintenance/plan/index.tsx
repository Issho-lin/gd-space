/*
 * @Author: pengli
 * @Date: 2023-07-20 10:06:47
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-27 10:52:44
 * @Description: 保养计划
 *
 * Copyright (c) 2023 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Input } from 'antd'
import { Button, ButtonSeries, Form, FuncButton, NewTitle, Select, Table } from '@/components'
import { PLANSTATUS_OPTIONS, useColumns } from './const'
import { useApi, useTable } from '@/hooks'
import './index.less'
import { useCallback, useEffect, useState } from 'react'
import type { MaintenancePlan as MaintenancePlanType } from '@/api/facility'
import Detail from './detail'
// import { history } from 'umi'
import type { MaintenancePlan as Mplan } from '@/api/facility'
import { useNavigate } from 'react-router-dom'
import Main from '@/layouts/main'
const MaintenancePlan: React.FC = () => {
  const navigate = useNavigate()

  const {
    MaintenancePlan: { useMaintenancePlanApi },
  } = useApi('Facility')
  const {
    total,
    loading,
    queryMaintenancePlan,
    maintenancePlanPages,
    fetchMaintenancePlanPages,
    dispathcDeleteMaintenancePlan,
    dispathcUpdateMaintenancePlan,
  } = useMaintenancePlanApi()

  //列表
  const [filterForm] = Form.useForm()
  const { pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)
  const [detailVisible, setDetailVisible] = useState<boolean>(false)
  const [detailData, setDetailData] = useState<Mplan.ResQueryList>()

  useEffect(() => {
    fetchMaintenancePlanPages({ pageNum, pageSize, ...filters })
  }, [fetchMaintenancePlanPages, filters, pageNum, pageSize])

  //操作
  const handleAction = useCallback(
    (type, record) => {
      if (type === 'edit') {
        navigate(location.pathname + '/2?id=' + record.id)
      }
      if (type === 'detail') {
        queryMaintenancePlan({ id: record.id }, (data) => {
          setDetailData(data)
          setDetailVisible(true)
        })
      }
      if (type === 'delete') {
        dispathcDeleteMaintenancePlan({ id: record.id }, () => {
          setPage({ pageNum: 1 })
          updateFilters()
        })
        return
      }
    },
    [navigate, queryMaintenancePlan, dispathcDeleteMaintenancePlan, setPage, updateFilters],
  )

  const [columns] = useColumns((record: MaintenancePlanType.ResPageList, checked: boolean) => {
    const params = { status: +checked, id: record.id }
    dispathcUpdateMaintenancePlan.run(params, updateFilters)
  }, handleAction)

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button
                  type="primary"
                  icon="add"
                  onClick={() => navigate(location.pathname + '/1')}
                >
                  新增
                </Button>
              ),
            }}
          />
        }
      >
        <Form layoutMode="inline" form={filterForm}>
          <Form.Item name="searchKey">
            <Input
              autoComplete="off"
              allowClear
              placeholder="请输入保养计划名称"
              style={{ width: 190 }}
            />
          </Form.Item>
          <Form.Item name="planStatus">
            <Select
              allowClear
              placeholder="请选择保养计划状态"
              style={{ width: 180 }}
              options={PLANSTATUS_OPTIONS}
            />
          </Form.Item>
        </Form>
        <ButtonSeries>
          <Button
            type="primary"
            icon="search"
            onClick={() => {
              setPage({ pageNum: 1 })
              updateFilters()
            }}
          >
            搜索
          </Button>
          <Button
            onClick={() => {
              filterForm.resetFields()
              setPage({ pageNum: 1 })
              updateFilters()
            }}
          >
            重置
          </Button>
        </ButtonSeries>
      </NewTitle>
      <Detail
        visible={detailVisible}
        onClose={() => {
          setDetailVisible(false)
          setDetailData(undefined)
        }}
        detailData={detailData}
      />
      <Table
        rowKey="id"
        columns={columns}
        dataSource={maintenancePlanPages}
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading || dispathcUpdateMaintenancePlan.loading}
      />
    </Main>
  )
}
export default MaintenancePlan
