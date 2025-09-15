/*
 * @Author: linqibin
 * @Date: 2022-03-24 15:26:02
 * @LastEditors: linqibin
 * @LastEditTime: 2022-08-17 17:54:27
 * @Description: 住户新增编辑业务逻辑hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useState, useCallback, useEffect, useMemo } from 'react'
import { useApi } from '@/hooks'
import { Form } from '@/components'
import dayjs from 'dayjs'
import { buildProjectFormData } from './const'
import type { ListType } from '@/api/setting/platform/resident'
import type { FormInstanceType } from '@/components/form/type'

export function useOptions(projectOptions: any) {
  const { useFetchBuildingOptionsApi, useFetchHouseOptionsApi } = useApi('Common')
  const { fetchBuildingOptions, buildingOptions } = useFetchBuildingOptionsApi()
  const { fetchHouseOptions, houseOptions } = useFetchHouseOptionsApi()
  const projectFormData = useMemo(() => {
    return buildProjectFormData({
      projectOptions,
      buildingOptions,
      houseOptions,
    })
  }, [buildingOptions, houseOptions, projectOptions])
  return {
    fetchBuildingOptions,
    fetchHouseOptions,
    projectFormData,
  }
}

export function useFormFieldChange(
  form: FormInstanceType,
  fetchBuildingOptions: any,
  fetchHouseOptions: any,
) {
  const handleFormFiledChange = useCallback(
    async (name, _e, option) => {
      if (option?.code) {
        switch (name) {
          case 'projectId':
            const buildings = await fetchBuildingOptions({
              projectId: option.value,
            })
            const building = buildings?.[0]
            form.setFieldsValue({
              projectCode: option.code,
              buildingCode: building?.code,
              buildingId: building?.value,
            })
            const house = await fetchHouseOptions({
              buildingId: building?.value,
            })
            form.setFieldsValue({
              houseId: house?.[0]?.value,
              houseCode: house?.[0]?.code,
              houseArea: house?.[0]?.extra?.houseArea,
              houseStatus: house?.[0]?.extra?.houseStatus,
            })
            break
          case 'buildingId':
            const _house = await fetchHouseOptions({
              buildingId: option.value,
            })
            form.setFieldsValue({
              buildingCode: option.code,
              houseId: _house?.[0]?.value,
              houseCode: _house?.[0]?.code,
              houseArea: _house?.[0]?.extra?.houseArea,
              houseStatus: _house?.[0]?.extra?.houseStatus,
            })
            break
          case 'houseId':
            const {
              extra: {
                extra: { houseArea, houseStatus },
              },
            } = option
            form.setFieldsValue({
              houseCode: option.code,
              houseArea,
              houseStatus,
            })
            break

          default:
            break
        }
      }
    },
    [fetchBuildingOptions, fetchHouseOptions, form],
  )
  return {
    handleFormFiledChange,
  }
}

export function useResidentOperate() {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const { useResidentApi } = useApi('Resident')
  const { dispatchAddOrUpdateResident, dispatchDeleteResident, confirmLoading } = useResidentApi()

  const [showModal, setShowModal] = useState(false)
  const [showDrawer, setShowDrawer] = useState(false)
  const [clientPhoto, setClientPhoto] = useState('')
  const [clientCode, setClientCode] = useState<string>()
  const [showImgPath, setShowImgPath] = useState<string>()

  const [addForm] = Form.useForm()
  const [editForm] = Form.useForm()
  // 新增
  const handleAdd = useCallback(() => {
    setShowModal(true)
    setShowImgPath('')
    setClientPhoto('')
    setClientCode(undefined)
    addForm.resetFields()
    // addForm.setFieldsValue()
  }, [addForm, setClientPhoto, setShowImgPath, setShowModal])
  // 编辑
  const handleEdit = useCallback(
    (record: ListType) => {
      setShowDrawer(true)
      setClientCode(record.clientCode)
      setShowImgPath(record.showImgPath)
      setClientPhoto(record.clientPhoto)
      editForm.setFieldsValue({
        ...record,
        leaseTime: record.leaseTime ? dayjs(record.leaseTime) : undefined,
      })
    },
    [editForm, setClientCode, setClientPhoto, setShowImgPath],
  )
  // 删除
  const handleDelete = useCallback(
    (record: ListType, callback?: () => void) => {
      dispatchDeleteResident(
        {
          clientCode: record.clientCode,
        },
        callback,
      )
    },
    [dispatchDeleteResident],
  )
  // 新增编辑提交
  const onFinish = useCallback(
    (values, callback?: () => void) => {
      dispatchAddOrUpdateResident(
        {
          ...values,
          clientPhoto,
          clientCode,
          leaseTime: values.leaseTime ? dayjs(values.leaseTime).format('YYYY-MM-DD') : undefined,
        },
        () => {
          callback?.()
          setShowModal(false)
        },
      )
    },
    [dispatchAddOrUpdateResident, clientPhoto, clientCode],
  )

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    if (!showDrawer) {
      setShowImgPath('')
    }
  }, [showDrawer])

  useEffect(() => {
    if (!showModal) {
      setShowImgPath(undefined)
    }
  }, [showModal])

  useEffect(() => {
    console.log(clientPhoto)
  }, [clientPhoto])

  return {
    showModal,
    setShowModal,
    showDrawer,
    setShowDrawer,
    addForm,
    editForm,
    projectOptions,
    onFinish,
    showImgPath,
    setShowImgPath,
    clientCode,
    setClientCode,
    clientPhoto,
    setClientPhoto,
    handleAdd,
    handleDelete,
    handleEdit,
    confirmLoading
  }
}
