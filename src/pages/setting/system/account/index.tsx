/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-01 16:28:19
 * @Description: 账号管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useState, useMemo, useCallback, useReducer } from 'react'
import {
  Button,
  Table,
  Form,
  Upload,
  Query,
  FuncButton,
  Modal,
  Select,
  NewTitle,
} from '@/components'
import { useApi } from '@/hooks'
import { useColumns } from './hooks'
import { _formData, ValidateOpt } from './const'
import styles from './index.module.less'
import { DatePicker, Dropdown, Input, Menu, Space } from 'antd'
import dayjs from 'dayjs'
import { DownOutlined } from '@ant-design/icons'
import Main from '@/layouts/main'

const Validator: React.FC<{
  value?: number
  time: string
  onChange?: (v: number) => void
  onPickerChange?: (time: string) => void
  visible: boolean
  type: string
}> = ({ value, time, onChange, onPickerChange, visible, type }) => {
  useEffect(() => {
    console.log(value)
  }, [value])

  const [showPicker, setShowPicker] = useState(false)

  useEffect(() => {
    if (!visible) {
      setShowPicker(false)
    }
  }, [visible])

  const opt = useMemo(() => {
    if (type === 'add') {
      return ValidateOpt
    }
    return [
      {
        label: '维持原有',
        value: 0,
      },
      ...ValidateOpt,
    ]
  }, [type])

  const disabledDate = useCallback((current) => {
    return !!current && dayjs(current).isBefore(dayjs())
  }, [])
  return (
    <div>
      <span style={{ marginRight: 20, width: 130, display: 'inline-block' }}>
        {showPicker ? (
          <DatePicker
            defaultValue={dayjs(time)}
            allowClear={false}
            onChange={(v) => onPickerChange?.(dayjs(v).format('YYYY-MM-DD') + ' 23:59:59')}
            disabledDate={disabledDate}
          />
        ) : (
          <>{time || '永久有效'}</>
        )}
      </span>
      <Dropdown
        trigger={['click']}
        dropdownRender={() => (
          <Menu
            // selectedKeys={[`${value}`]}
            onClick={(v) => {
              setShowPicker(+v.key === 100)
              onChange?.(+v.key)
            }}
          >
            {opt.map((item) => (
              <Menu.Item key={item.value}>{item.label}</Menu.Item>
            ))}
          </Menu>
        )}
      >
        <a onClick={(e) => e.preventDefault()}>
          <Space>
            修改有效期
            <DownOutlined />
          </Space>
        </a>
      </Dropdown>
    </div>
  )
}

const Account: React.FC = () => {
  const { useAccountApi } = useApi('Account')
  const {
    fetchAccountList,
    accountList,
    total,
    fetchAccountRoles,
    dispatchAddOrUpdateAccount,
    dispatchInvokeAccount,
    dispatchResetAccountPass,
    accountRoles,
    fetchAccountDetail,
    loading,
    confirmLoading,
    resetLoading,
  } = useAccountApi()

  const [form] = Form.useForm()
  const [filterForm] = Form.useForm()

  const [validTime, setValidTime] = useState('')
  const [preValidTime, setPreValidTime] = useState('')
  const [preValidType, setPreValidType] = useState<number>()
  const [operate, setOperate] = useState('add')
  const [showModal, setShowModal] = useState(false)
  const [userId, setUserId] = useState<number>()
  const [headPhoto, setHeadPhoto] = useState<string>('')
  const [imgUrl, setImgUrl] = useState<string>()
  const [status, setStatus] = useState<number>()
  // const [filters, setFilters] = useState({})
  const [filters, updateFilters] = useReducer(() => {
    return filterForm.getFieldsValue()
  }, {})
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  // 获取列表
  const fetchList = useCallback(() => {
    fetchAccountList({
      ...page,
      ...filters,
      status,
    })
  }, [fetchAccountList, page, filters, status])
  // 新增编辑数据提交
  const onFinish = useCallback(
    (values) => {
      const params = {
        ...values,
        roleIds: values.roleIds?.join(','),
        headPhoto,
      }
      dispatchAddOrUpdateAccount(
        {
          ...params,
          userId,
          validTime: !validTime ? null : validTime,
          validType: !values.validType ? preValidType : values.validType,
        },
        () => {
          setShowModal(false)
          fetchList()
        },
      )
    },
    [headPhoto, dispatchAddOrUpdateAccount, userId, validTime, preValidType, fetchList],
  )
  // 条件查询
  const onFilterFinish = useCallback(() => {
    updateFilters()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [])
  // 重置密码
  const handleResetPass = useCallback(() => {
    if (userId) {
      dispatchResetAccountPass({
        userId,
      })
    }
  }, [dispatchResetAccountPass, userId])
  // 新增
  const handleAdd = useCallback(
    (code) => {
      if (code === 'add') {
        setShowModal(true)
        setUserId(undefined)
        setHeadPhoto('')
        setImgUrl('')
        setOperate('add')
        setValidTime('')
        form.setFieldsValue({
          validType: 99,
        })
      }
    },
    [form],
  )
  // 编辑
  const handleEdit = useCallback(
    async (record) => {
      const res = await fetchAccountDetail({
        userId: record.userId,
      })
      setOperate('edit')
      setShowModal(true)
      setUserId(record.userId)
      setPreValidTime(record.validTime)
      setPreValidType(record.validType)
      setValidTime(record.validTime)
      if (res?.imagePath && res.headPhoto) {
        setImgUrl(res.imagePath + res.headPhoto)
      }
      setHeadPhoto(res?.headPhoto || '')
      form.setFieldsValue({
        ...res,
        roleIds: res?.roleIds?.split(',')?.map((item: string) => +item),
        validType: record.validType,
      })
    },
    [fetchAccountDetail, form],
  )
  // 启用/禁用
  const handleInvoke = useCallback(
    (record: { status: number; userId: number }) => {
      dispatchInvokeAccount(
        {
          userId: record.userId,
          status: record.status === 1 ? 0 : 1,
        },
        {
          onSuccess: () => {
            fetchList()
          },
        },
      )
    },
    [dispatchInvokeAccount, fetchList],
  )
  // 表格操作
  const handleTableAction = useCallback(
    (type: string, record: any) => {
      switch (type) {
        case 'edit':
          handleEdit(record)
          break
        case 'invoke':
          handleInvoke(record)
          break
        default:
          break
      }
    },
    [handleEdit, handleInvoke],
  )
  const onFilterStatus = useCallback((value) => {
    setStatus(value === -1 ? undefined : value)
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])
  // 表格操作栏
  const [columns] = useColumns(onFilterStatus, handleTableAction)
  // 生成表单数据
  const formData = useMemo(() => {
    return [
      ..._formData,
      {
        key: '4',
        field: 'SELECT',
        name: 'roleIds',
        label: '角色名称',
        rules: [{ required: true, message: '请选择角色名称' }],
        props: {
          mode: 'multiple',
        },
        options: accountRoles,
      },
      {
        key: '6',
        field: 'INPUT',
        name: 'email',
        label: '邮箱',
      },
    ]
  }, [accountRoles])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    fetchAccountRoles()
  }, [fetchAccountRoles])

  useEffect(() => {
    if (!showModal) {
      form.resetFields()
      setImgUrl(undefined)
    }
  }, [form, showModal])

  // const AddValiddateOpt = useMemo(() => {
  //   return ValidateOpt.map((item) => {
  //     if (item.value === 99) {
  //       return item
  //     }
  //     return {
  //       ...item,
  //       label: `${item.label}（截止${
  //         dayjs().add(item.value, 'day').format('YYYY-MM-DD') + ' 23:59:59'
  //       }）`,
  //     }
  //   })
  // }, [])

  const onChangeValidate = useCallback(
    (v) => {
      if (v === 100) {
        setValidTime(dayjs().format('YYYY-MM-DD') + ' 23:59:59')
        return
      }
      if (v === 99) {
        setValidTime('')
        return
      }
      if (v === 0) {
        setValidTime(preValidTime)
        return
      }
      // 如果是新增的，或者原来是永久或已过期的，从当前时间算起往后延续，否则从当前有效期算起
      if (operate === 'add' || !preValidTime || dayjs().isAfter(dayjs(preValidTime))) {
        const date = dayjs().add(v, 'day').format('YYYY-MM-DD') + ' 23:59:59'
        setValidTime(date)
      } else {
        const date = dayjs(preValidTime).add(v, 'day').format('YYYY-MM-DD') + ' 23:59:59'
        setValidTime(date)
      }
    },
    [operate, preValidTime],
  )

  return (
    <Main>
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={handleAdd} />}>
        <Form layoutMode="inline" width="100%" form={filterForm}>
          <Form.Item name="roleId">
            <Select
              placeholder="请选择角色名称"
              style={{ width: 160 }}
              options={accountRoles}
              allowClear
            />
          </Form.Item>
          <Form.Item name="searchKey">
            <Query width={240} placeholder="请输入账号、姓名、电话" />
          </Form.Item>
        </Form>
        <Button type="primary" icon="search" onClick={onFilterFinish}>
          查询
        </Button>
      </NewTitle>
      <Table
        columns={columns}
        dataSource={accountList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        scrollX={1300}
        loading={loading}
      />
      <Modal
        open={showModal}
        onCancel={() => setShowModal(false)}
        title="账号信息"
        width={800}
        onOk={() => form.submit()}
        confirmLoading={confirmLoading}
      >
        <div className={styles['modal-row']}>
          <div className={styles.form}>
            <Form data={formData} width={500} form={form} onFinish={onFinish}>
              {/* {operate === 'add' ? (
                <Form.Item
                  rules={[{ required: true }]}
                  initialValue={99}
                  label="账号有效期"
                  name="validType"
                >
                  <Select options={AddValiddateOpt} onChange={onChangeValidate} />
                </Form.Item>
              ) : (
                <>
                  <Form.Item label="账号有效期" name="validType">
                    <Validator
                      visible={showModal}
                      time={validTime}
                      onChange={onChangeValidate}
                      onPickerChange={setValidTime}
                    />
                  </Form.Item>
                </>
              )} */}
              <Form.Item label="账号有效期" name="validType">
                <Validator
                  type={operate}
                  visible={showModal}
                  time={validTime}
                  onChange={onChangeValidate}
                  onPickerChange={setValidTime}
                />
              </Form.Item>
              <Form.Item label="备注" name="remark">
                <Input.TextArea rows={4} />
              </Form.Item>
            </Form>
          </div>
          <div className={styles.upload}>
            <Upload onSuccess={setHeadPhoto} imgUrl={imgUrl} />
            {!!userId && (
              <div className={styles.reset}>
                <Button type="primary" onClick={handleResetPass} loading={resetLoading}>
                  重置密码
                </Button>
                <span>重置为手机号后六位</span>
              </div>
            )}
          </div>
        </div>
      </Modal>
    </Main>
  )
}
export default Account
