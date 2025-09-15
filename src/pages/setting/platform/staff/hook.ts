/*
 * @Author: linqibin
 * @Date: 2022-03-24 15:50:47
 * @LastEditors: liuyue
 * @LastEditTime: 2022-07-20 16:13:07
 * @Description: 员工新增编辑业务逻辑hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useState, useCallback, useEffect } from 'react'
import { useApi } from '@/hooks'
import { Form } from '@/components'
import dayjs from 'dayjs'

export function useStaffOperate() {
  const { useFetchOrgTreeApi } = useApi('Common')
  const { orgTree, fetchOrgTree } = useFetchOrgTreeApi()

  const { useStaffAPi } = useApi('Staff')
  const { dispatchAddOrUpdateStaff, dispatchDeleteStaff, confirmLoading } = useStaffAPi()

  const [showModal, setShowModal] = useState(false)
  const [avatar, setAvatar] = useState<string>()
  const [employeePhoto, setEmployeePhoto] = useState<string>()
  const [employeeId, setEmployeeId] = useState<number>()

  const [form] = Form.useForm()
  //   新增
  const handleAdd = useCallback((code) => {
    if (code === 'add') {
      setShowModal(true)
      setAvatar('')
      setEmployeePhoto(undefined)
    }
  }, [])
  //   编辑
  const handleEdit = useCallback(
    (record) => {
      setEmployeeId(record.employeeId)
      setAvatar(record.showImgPath + record.employeePhoto)
      setEmployeePhoto(record.employeePhoto)
      setShowModal(true)
      form.setFieldsValue({
        ...record,
        employeeOrgList: record.employeeOrgIds?.split(',')?.map((id: string) => +id),
        birthday: record.birthday ? dayjs(record.birthday) : '',
      })

      console.log(dayjs(record.birthday), '111')
    },
    [form],
  )
  //   删除
  const handleDelete = useCallback(
    (record, callback?: () => void) => {
      dispatchDeleteStaff(
        {
          employeeId: record.employeeId,
        },
        () => {
          callback?.()
        },
      )
    },
    [dispatchDeleteStaff],
  )
  //   新增编辑提交
  const onFinish = useCallback(
    (values, callback?: () => void) => {
      console.log(values)
      dispatchAddOrUpdateStaff(
        {
          ...values,
          employeeId,
          employeePhoto,
          birthday: values.birthday ? dayjs(values.birthday).format('YYYY-MM-DD') : undefined,
        },
        () => {
          setShowModal(false)
          callback?.()
        },
      )
    },
    [dispatchAddOrUpdateStaff, employeeId, employeePhoto, setShowModal],
  )

  useEffect(() => {
    fetchOrgTree()
  }, [fetchOrgTree])

  useEffect(() => {
    if (!showModal) {
      setEmployeeId(undefined)
      form.resetFields()
    }
  }, [form, showModal])

  return {
    showModal,
    setShowModal,
    avatar,
    setAvatar,
    handleAdd,
    handleEdit,
    handleDelete,
    form,
    employeeId,
    employeePhoto,
    setEmployeePhoto,
    orgTree,
    onFinish,
    confirmLoading,
  }
}
