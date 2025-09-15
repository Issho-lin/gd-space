/*
 * @Author: linqibin
 * @Date: 2024-01-23 16:38:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-27 10:37:40
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import SearchForm from './search'
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import { useApi, useColumn, useTable } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import type { AssetClassifyAssetTree } from '@/hooks/useApi/facility/asset/classify'
import { stdItemColumns } from '../const'
import CreateForm from './create'
import type { MaintenanceStandard } from '@/api/facility'
import Detail from './detail'
interface IProps {
  assetTree: AssetClassifyAssetTree[]
  projectOptions: OptionsType[]
}
const MaintenanceItem: React.FC<IProps> = ({ assetTree, projectOptions }) => {
  const [filterForm] = Form.useForm()
  const [createForm] = Form.useForm()
  const [id, setId] = useState<number>()
  const [showModal, setShowModal] = useState(false)
  const [detailVisible, setDetailVisible] = useState<boolean>(false)
  const [detailData, setDetailData] = useState<MaintenanceStandard.ResMaintenanceStdItemPages>()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)
  const [num, setNum] = useState<number>(0)

  const {
    MaintenanceStandard: { useMaintenanceStdItemApi },
  } = useApi('Facility')
  const {
    total,
    loading,
    stdItemPages,
    fetchMaintenanceStdItemPages,
    dispathcDeleteMaintenanceStdItem,
    dispatchCreateOrUpdateMaintenanceStdItem,
  } = useMaintenanceStdItemApi()

  const fetchList = useCallback(async () => {
    filters.assetClassificationId =
      filters.assetClassificationId?.[filters.assetClassificationId.length - 1]
    return await fetchMaintenanceStdItemPages({
      ...page,
      ...filters,
    })
  }, [fetchMaintenanceStdItemPages, filters, page])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const onCreate = () => {
    setNum(1)
    setShowModal(true)
    createForm.resetFields()
  }
  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])
  const onFinish = useCallback(
    (values: any) => {
      const projectName = projectOptions.find((item) => item.value === values.projectId)?.label
      const params = {
        ...values,
        id,
        projectName,
        assetClassificationId:
          values.assetClassificationId?.[values.assetClassificationId.length - 1],
        assetClassification: JSON.stringify(values.assetClassificationId ?? []),
      }
      if (values.inputType === 1) {
        params.inputParams = {
          judgeOption: params.judgeOption,
          judgeNormal: params.judgeNormal,
        }
        delete params.judgeOption
        delete params.judgeNormal
      }
      if (values.inputType === 2) {
        const [min, max] = params.rangeVal.split(',')
        params.inputParams = {
          min,
          max,
        }
        delete params.rangeVal
      }
      if (values.inputType === 3 || values.inputType === 4) {
        params.inputParams = {
          // check: params.check,
          require: params.require,
        }
        delete params.check
        delete params.require
      }
      dispatchCreateOrUpdateMaintenanceStdItem.run(params, () => {
        setShowModal(false)
        createForm.resetFields()
        updateFilters()
        setId(undefined)
      })
    },
    [projectOptions, id, dispatchCreateOrUpdateMaintenanceStdItem, createForm, updateFilters],
  )
  const [columns] = useColumn({
    _columns: stdItemColumns,
    actions: ['detail', 'edit', 'delete'],
    onClick: (action: string, record: MaintenanceStandard.ResMaintenanceStdItemPages) => {
      if (action === 'edit') {
        setNum(2)
        setId(record.id)
        createForm.setFieldsValue({
          ...record,
          assetClassificationId: JSON.parse(
            record.assetClassification ? record.assetClassification : '[]',
          ),
          judgeOption: record.inputParams?.judgeOption,
          judgeNormal: record.inputParams?.judgeNormal,
          // check: record.inputParams?.check,
          require: record.inputParams?.require,
          rangeVal:
            record.inputType === 2
              ? `${record.inputParams?.min},${record.inputParams?.max}`
              : undefined,
        })
        setShowModal(true)
      }
      if (action === 'detail') {
        const projectName = projectOptions.find((item) => item.value === record.projectId)?.label
        setDetailData({ ...record, projectName: projectName as string })
        setDetailVisible(true)
      }
      if (action === 'delete') {
        dispathcDeleteMaintenanceStdItem({ id: record.id }, updateFilters)
      }
    },
    width: 180,
    fixed: 'right',
  })

  return (
    <>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={onCreate}>
                  新增
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm
          form={filterForm}
          onSearch={onSearch}
          assetClassifyTree={assetTree}
          placeholder="请输入检查项"
        />
      </NewTitle>
      <CreateForm
        num={num}
        form={createForm}
        visible={showModal}
        onFinish={onFinish}
        projectOptions={projectOptions}
        assetTree={assetTree}
        onClose={() => {
          setShowModal(false)
          createForm.resetFields()
        }}
        confirmLoading={dispatchCreateOrUpdateMaintenanceStdItem.loading}
      />
      <Detail
        visible={detailVisible}
        onClose={() => {
          setDetailVisible(false)
          setDetailData(undefined)
        }}
        detailData={detailData}
      />
      <Table
        order
        rowKey={'id'}
        columns={columns}
        dataSource={stdItemPages}
        total={total}
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        scrollX={1300}
        loading={loading}
      />
    </>
  )
}
export default MaintenanceItem
