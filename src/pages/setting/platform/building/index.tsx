/*
 * @Author: linqibin
 * @Date: 2021-12-06 14:59:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-10 11:43:28
 * @Description: 楼栋数据
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useState, useCallback, useEffect, useMemo } from 'react'
import { Button, Form, Table, FuncButton, Modal, NewTitle } from '@/components'
import { _columns } from './const'
import { useApi, useColumn } from '@/hooks'
import FilterForm from './filterForm'
import { Regs } from '@/utils/check'
import Main from '@/layouts/main'
import { useTranslation } from 'react-i18next'
const Building: React.FC = () => {
  const { t } = useTranslation('platform')
  const { useBuildingApi } = useApi('Building')
  const { useFetchProjectOptionsApi } = useApi('Common')
  const {
    fetchBuildingList,
    loading,
    total,
    buildingList,
    dispatchAddOrUpdateBuilding,
    confirmLoading,
    dispatchDeleteBuilding,
  } = useBuildingApi()
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const { useProjectAreaList } = useApi('ProjectArea')
  const { getProjectAreaList, projectAreaOptions, setProjectAreaList } = useProjectAreaList()
  const [filters, setFilters] = useState({})
  const [showModal, setShowModal] = useState(false)
  const [buildingId, setBuildingId] = useState<number>()
  const [searchForm] = Form.useForm()
  const [operateForm] = Form.useForm()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const fetchList = useCallback(() => {
    fetchBuildingList({
      ...page,
      ...filters,
    })
  }, [fetchBuildingList, page, filters])
  const handleFuncClick = useCallback(
    (type) => {
      if (type === 'add') {
        setShowModal(true)
        if (projectOptions.length === 1) {
          operateForm.setFieldsValue({
            projectId: projectOptions[0].value,
          })
          getProjectAreaList({
            projectId: projectOptions[0].value,
          })
        }
      }
    },
    [getProjectAreaList, operateForm, projectOptions],
  )
  const handleEdit = useCallback(
    (record) => {
      setBuildingId(record.buildingId)
      setShowModal(true)
      getProjectAreaList({
        projectId: record.projectId,
      })
      operateForm.setFieldsValue(record)
    },
    [getProjectAreaList, operateForm],
  )
  const handleDelete = useCallback(
    (record) => {
      dispatchDeleteBuilding(
        {
          buildingId: record.buildingId,
        },
        {
          onSuccess: fetchList,
        },
      )
    },
    [dispatchDeleteBuilding, fetchList],
  )
  const handleTableActions = useCallback(
    (type, record) => {
      switch (type) {
        case 'edit':
          handleEdit(record)
          break
        case 'delete':
          handleDelete(record)
          break
        default:
          break
      }
    },
    [handleDelete, handleEdit],
  )
  const onFinish = useCallback(
    (values) => {
      dispatchAddOrUpdateBuilding(
        {
          ...values,
          buildingId,
        },
        {
          onSuccess: () => {
            fetchList()
            setShowModal(false)
          },
        },
      )
    },
    [dispatchAddOrUpdateBuilding, fetchList, buildingId],
  )
  // const [size] = useResize()

  const [columns] = useColumn({
    _columns,
    onClick: handleTableActions,
    actions: ['edit', 'delete'],
    width: 40,
    fixed: 'right',
  })

  // const buildingCodeFields = useMemo(() => {
  //   if (buildingId) {
  //     return [
  //       {
  //         key: '3',
  //         field: 'INPUT',
  //         name: 'buildingCode',
  //         label: '楼栋编号',
  //         rules: [{ required: true, message: '请输入楼栋编号' }],
  //         // isText: true,
  //       },
  //     ]
  //   }
  //   return []
  // }, [buildingId])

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
        // initialValue: projectOptions.length === 1 ? projectOptions[0].value : undefined,
        itemStyle: {
          display: buildingId ? 'none' : 'block',
        },
      },
      {
        key: '2',
        field: 'TEXT',
        name: 'projectName',
        label: t('$项目名称$'),
        itemStyle: {
          display: buildingId ? 'block' : 'none',
        },
      },
      {
        key: '7',
        field: 'SELECT',
        name: 'areaCode',
        label: t('$项目区域$'),
        rules: [
          {
            required: true,
            message: t('$请选择项目区域$'),
          },
        ],
        options: projectAreaOptions,
      },
      {
        key: '3',
        field: 'INPUT',
        name: 'buildingName',
        label: t('$楼栋名称$'),
        rules: [
          {
            required: true,
          },
        ],
      },
      {
        key: '6',
        field: 'INPUT',
        name: 'buildingCode',
        label: t('$楼栋编号$'),
        rules: [
          {
            required: true,
          },
          {
            pattern: Regs.en_Num,
            message: t('$请输入英文字母、下划线或数字$'),
          },
        ],
        isText: !!buildingId,
        props: {
          maxLength: 20,
          showCount: true,
        },
      },
      {
        key: '8',
        field: 'INPUTNUMBER',
        name: 'aboveGroundFloor',
        label: t('$地上楼层数$'),
        rules: [
          {
            required: true,
          },
        ],
        props: {
          min: 1,
          precision: 0,
        },
      },
      {
        key: '9',
        field: 'INPUTNUMBER',
        name: 'undergroundFloor',
        label: t('$地下楼层数$'),
        rules: [
          {
            required: true,
          },
        ],
        props: {
          min: 0,
          precision: 0,
        },
      },
      {
        key: '4',
        field: 'INPUT',
        name: 'externalBuildingUnit',
        label: t('$外部楼栋$'),
      },
      {
        key: '5',
        field: 'TEXTAREA',
        name: 'remarks',
        label: t('$备注$'),
        props: {
          rows: 4,
        },
      },
    ]
  }, [t, projectOptions, buildingId, projectAreaOptions])
  const onFilterChange = useCallback(() => {
    const values = searchForm.getFieldsValue()
    setFilters(values)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [searchForm])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  useEffect(() => {
    if (!showModal) {
      operateForm.resetFields()
      setBuildingId(undefined)
      setProjectAreaList([])
    }
  }, [operateForm, setProjectAreaList, showModal])
  const onFieldChange = useCallback(
    (key: string, value: any) => {
      if (key === 'projectId') {
        getProjectAreaList({
          projectId: value,
        })
      }
    },
    [getProjectAreaList],
  )
  return (
    <Main>
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={handleFuncClick} />}>
        <FilterForm form={searchForm} projectOptions={projectOptions} />
        <Button type="primary" onClick={onFilterChange} icon="search">
          {t('$查询$')}
        </Button>
      </NewTitle>
      <Table
        columns={columns}
        dataSource={buildingList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
        // scrollX={1300}
      />
      <Modal
        open={showModal}
        title={`${buildingId ? t('$编辑$') : t('$新增$')}`}
        onCancel={() => setShowModal(false)}
        onOk={() => {
          operateForm.submit()
        }}
        width={620}
        centered
        confirmLoading={confirmLoading}
      >
        <Form
          form={operateForm}
          data={operateFormData}
          // width={620}
          style={{
            margin: 'auto',
          }}
          onFinish={onFinish}
          layout={{
            labelCol: {
              span: 6,
            },
            wrapperCol: {
              span: 16,
            },
          }}
          onChange={onFieldChange}
        />
      </Modal>
    </Main>
  )
}
export default Building
