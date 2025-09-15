/*
 * @Author: liuyue
 * @Date: 2023-02-02 11:38:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-07 14:38:46
 * @Description: 楼层管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Form, Modal, Table } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { useFetchProjectOptionsApi } from '@/hooks/useApi/common'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { _columns } from './const'
import FilterForm from './filterForm'
import Main from '@/layouts/main'
import { useTranslation } from 'react-i18next'
const Floor: React.FC = () => {
  const { t } = useTranslation('platform')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const { useFloorApi } = useApi('Floor')
  const {
    floorList,
    total,
    loading,
    fetchFloorList,
    dispatchAddOrUpdateFloor,
    dispatchDeleteFloor,
    confirmLoading,
  } = useFloorApi()
  const { useFetchFloorTreeApi } = useApi('Common')
  const { buildingOptions, fetchFloorTreeOptions } = useFetchFloorTreeApi()
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [filterForm] = Form.useForm()
  const [filters, setFilters] = useState({})

  //列表查询
  const handleSearch = useCallback(() => {
    const values = filterForm.getFieldsValue()
    setFilters(values)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [filterForm])

  // 获取列表
  const fetchList = useCallback(() => {
    fetchFloorList({
      ...page,
      ...filters,
    })
  }, [fetchFloorList, filters, page])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  const [showModal, setShowModal] = useState(false)
  const [floorId, setFloorId] = useState<number>()
  const [operateForm] = Form.useForm()
  const [selProject, setSelProject] = useState()
  const onAdd = useCallback(() => {
    setShowModal(true)
  }, [])
  const onFinish = useCallback(
    (values) => {
      dispatchAddOrUpdateFloor(
        {
          ...values,
          floorId: floorId,
        },
        () => {
          setShowModal(false)
          fetchList()
        },
      )
    },
    [dispatchAddOrUpdateFloor, fetchList, floorId],
  )
  const [floorOptions, setFloorOptions] = useState<OptionsType[]>([])
  const operateFormData = useMemo(() => {
    return [
      {
        key: '1',
        field: 'SELECT',
        name: 'projectId',
        label: t('$项目名称$'),
        rules: [
          {
            required: true,
            message: t('$请选择项目名称$'),
          },
        ],
        options: projectOptions,
      },
      {
        key: '2',
        field: 'SELECT',
        name: 'buildingId',
        label: t('$楼栋名称$'),
        rules: [
          {
            required: true,
            message: t('$请选择楼栋名称$'),
          },
        ],
        options: buildingOptions,
      },
      {
        key: '6',
        field: 'SELECT',
        name: 'currentFloor',
        label: t('$楼层$'),
        rules: [
          {
            required: true,
          },
        ],
        options: floorOptions,
        props: {
          suffixIcon: t('$层$'),
        },
      },
      {
        key: '3',
        field: 'INPUT',
        name: 'floorName',
        label: t('$楼层名称$'),
        rules: [
          {
            required: true,
          },
        ],
        props: {
          maxLength: 100,
        },
      },
      {
        key: '4',
        field: 'TEXT',
        name: 'floorCode',
        label: t('$楼层编号$'),
        rules: [
          {
            required: false,
          },
        ],
        itemStyle: {
          display: !floorId ? 'none' : 'block',
        },
      },
      {
        key: '5',
        field: 'TEXTAREA',
        name: 'remarks',
        label: t('$备注$'),
        props: {
          rows: 4,
          maxLength: 1000,
        },
      },
    ]
  }, [t, projectOptions, buildingOptions, floorOptions, floorId])

  // 表格操作栏
  const handleTableActions = useCallback(
    (type, record) => {
      switch (type) {
        case 'edit':
          setFloorId(record.floorId)
          setShowModal(true)
          operateForm.setFieldsValue({
            ...record,
          })
          setSelProject(record.projectId)
          break
        case 'delete':
          dispatchDeleteFloor(
            {
              floorId: record.floorId,
            },
            () => {
              fetchList()
            },
          )
          break
        default:
          break
      }
    },
    [dispatchDeleteFloor, fetchList, operateForm],
  )
  const [columns] = useColumn({
    _columns,
    actions: ['edit', 'delete'],
    fixed: 'right',
    onClick: handleTableActions,
  })
  useEffect(() => {
    if (!showModal) {
      operateForm.resetFields()
      setFloorId(undefined)
      setFloorOptions([])
    }
  }, [operateForm, showModal])
  const onValuesChange = useCallback(
    (name, value, item) => {
      console.log(name, value, item)
      if (name === 'projectId') {
        // operateForm.setFieldsValue({ buildingId: undefined })
        setSelProject(value)
        setFloorOptions([])
        operateForm.resetFields(['buildingId', 'currentFloor'])
      } else if (name === 'buildingId') {
        console.log(item)
        const { extra } = item
        setFloorOptions(
          extra.floorRangeList.map((child: any) => ({
            value: child,
            label: child,
          })),
        )
        operateForm.resetFields(['currentFloor'])
      } else if (name === 'currentFloor') {
        // const floorName = operateForm.getFieldValue('floorName')
        // operateForm.setFieldsValue({ floorName: `${value}F` })
      }
    },
    [operateForm],
  )
  useEffect(() => {
    if (selProject) {
      fetchFloorTreeOptions({
        projectId: selProject,
      })
    }
  }, [fetchFloorTreeOptions, selProject])
  useEffect(() => {
    if (showModal && floorId && buildingOptions.length) {
      const buildingId = operateForm.getFieldValue('buildingId')
      const curBuildings = buildingOptions.find((item: any) => item.value === buildingId)
      console.log(curBuildings)
      if (!curBuildings?.floorRangeList) {
        return
      }
      setFloorOptions(
        curBuildings.floorRangeList.map((child: any) => ({
          value: child,
          label: child,
        })),
      )
    }
  }, [buildingOptions, floorId, operateForm, showModal])
  return (
    <Main>
      <FilterForm
        form={filterForm}
        onSearch={handleSearch}
        onAdd={onAdd}
        projectOptions={projectOptions}
        fetchList={fetchList}
      />

      <Table
        columns={columns}
        dataSource={floorList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        rowKey={(record) => record.floorId}
        loading={loading}
      />

      <Modal
        open={showModal}
        title={`${floorId ? t('$编辑$') : t('$新增$')}`}
        onCancel={() => setShowModal(false)}
        onOk={() => {
          operateForm.submit()
        }}
        confirmLoading={confirmLoading}
      >
        <Form
          form={operateForm}
          data={operateFormData}
          width={400}
          style={{
            margin: 'auto',
          }}
          onFinish={onFinish}
          layout={{
            labelCol: {
              span: 5,
            },
            wrapperCol: {
              span: 19,
            },
          }}
          onChange={onValuesChange}
        />
      </Modal>
    </Main>
  )
}
export default Floor
