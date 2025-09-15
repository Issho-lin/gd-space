/*
 * @Author: liuyue
 * @Date: 2022-01-21 08:30:22
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 11:03:18
 * @Description: 停车场管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { Table, Form } from '@/components'
import { parkLotcolumns } from './const'
import { useApi, useColumn, useResize } from '@/hooks'

import { AddForm } from './addForm'
import FilterForm from './filterForm'
import { ParkDetail } from './parkDetail'

import styles from './index.module.less'
import { useCallback, useEffect, useState } from 'react'
import Main from '@/layouts/main'
// import type { IRouteComponentProps } from 'umi'

const ParkLot: React.FC = () => {
  const [size] = useResize()

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { projectOptions, fetchProjectOptions } = useFetchProjectOptionsApi() //项目下拉

  const { useParkAPi, useAddParkApi, useDeleteParkApi, useModifyParkApi } = useApi('ParkLot')

  const { fetchParkList, parkList, total, loading } = useParkAPi() //停车场列表
  const { dispatchAddPark, loading: addLoading } = useAddParkApi() //添加停车场
  const { dispatchModifyPark, loading: editLoading } = useModifyParkApi() //编辑停车场
  const { dispatchDeletePark } = useDeleteParkApi() //删除停车场

  const [addForm] = Form.useForm()
  const [filterForm] = Form.useForm()

  const [filters, setFilters] = useState({})
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [showModal, setShowModal] = useState(false)

  const [showDetail, setShowDetail] = useState(false)
  const [parkInfo, setParkInfo] = useState({}) //详情页某个停车场信息

  const [isEdit, setIsEdit] = useState(false)
  const [isAdd, setIsAdd] = useState(false)

  //列表list构建 查询 操作
  const fetchList = useCallback(() => {
    fetchParkList({
      ...page,
      ...filters,
    })
  }, [fetchParkList, filters, page])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const handleAction = useCallback(
    (type, record) => {
      if (type === 'delete') {
        dispatchDeletePark(record.id, () => {
          setFilters((fs) => ({ ...fs }))
        })
        return
      }
      if (type === 'detail') {
        setParkInfo(record)
        setShowDetail(true)
        return
      }
    },
    [dispatchDeletePark],
  )

  const [columns] = useColumn({
    _columns: parkLotcolumns,
    width: size > 1850 ? 50 : 70,
    actions: ['detail'],
    onClick: handleAction,
    fixed: 'right',
  })

  //列表查询
  const handleSearch = useCallback(() => {
    const values = filterForm.getFieldsValue()
    setFilters(values)
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [filterForm])

  //添加停车场
  const handleAddPark = useCallback(() => {
    if (!showModal) {
      setShowModal(true)

      setIsEdit(false)
      setIsAdd(true)
    }
  }, [showModal])

  const onFinish = useCallback(
    (values) => {
      console.log(values, 'dispatchPark')
      if (isAdd) {
        dispatchAddPark(values, () => {
          setShowModal(false)
          setFilters((fs) => ({ ...fs }))
          setIsAdd(false)
        })
      }

      if (isEdit) {
        dispatchModifyPark(values, () => {
          setShowModal(false)
          setFilters((fs) => ({ ...fs }))
          setIsEdit(false)
          setParkInfo((fs) => ({ ...fs, ...values }))
        })
      }
    },
    [dispatchAddPark, dispatchModifyPark, isAdd, isEdit],
  )

  //各组件项目下拉
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  //停车场详情
  const onCloseDetail = useCallback(() => {
    setShowDetail(false)
    setParkInfo({})
  }, [])

  //移除停车场
  const handleUndock = useCallback(
    (id) => {
      dispatchDeletePark(id, () => {
        setFilters((fs) => ({ ...fs }))
        setShowDetail(false)
      })
    },
    [dispatchDeletePark],
  )

  //编辑停车场
  const handeleEdit = useCallback(() => {
    if (!showModal) {
      setShowModal(true)

      setIsAdd(false)
      setIsEdit(true)
    }
  }, [showModal])

  return (
    <Main>
      <div className={styles['pack-lot']}>
        <FilterForm
          form={filterForm}
          onSearch={handleSearch}
          onAdd={handleAddPark}
          projectOptions={projectOptions}
        />
        <Table
          columns={columns}
          dataSource={parkList}
          total={total}
          current={page.pageNum}
          pageSize={page.pageSize}
          onPageChange={setPage}
          rowKey={(record) => record.id}
          scrollX={1300}
          loading={loading}
        />
        <ParkDetail
          visible={showDetail}
          parkInfo={parkInfo}
          onClose={onCloseDetail}
          onUndock={handleUndock}
          onEdit={handeleEdit}
        />
        <AddForm
          form={addForm}
          showModal={showModal}
          onFinish={onFinish}
          onCancel={() => {
            setShowModal(false)
            if (isEdit) setIsEdit(false)
            if (isAdd) setIsAdd(false)
          }}
          onOk={() => addForm.submit()}
          projectOptions={projectOptions}
          defaultInfo={parkInfo}
          isEdit={isEdit}
          isAdd={isAdd}
          confirmLoading={isAdd ? addLoading : editLoading}
        />
      </div>
    </Main>
  )
}
export default ParkLot
