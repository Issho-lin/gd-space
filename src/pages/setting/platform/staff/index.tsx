/*
 * @Author: linqibin
 * @Date: 2021-12-13 12:03:00
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-10 11:38:53
 * @Description: 员工数据
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import {
  Button,
  Form,
  Table,
  Query,
  FuncButton,
  Modal,
  PreviewImg,
  Icon,
  NewTitle,
} from '@/components'
import { _columns, detailData } from './const'
import { useApi, useColumn } from '@/hooks'
import { withImport } from '@/hoc'
import { Select, TreeSelect } from 'antd'
import OperateForm from './operateForm'
import { useStaffOperate } from './hook'
import styles from './index.module.less'
import { CredentialsTypes, Educations } from '@/assets/define/const'
import Main from '@/layouts/main'
import { useTranslation } from 'react-i18next'
const Import = withImport(<Button type="primary">导入</Button>)
const Staff: React.FC = () => {
  const { t } = useTranslation('platform')
  //获取url上的productKey和id参数
  const mobile = new URLSearchParams(window.location.search).get('mobile')
  const { useStaffAPi } = useApi('Staff')
  const { staffList, fetchStaffList, total, loading } = useStaffAPi()
  const {
    orgTree,
    showModal,
    setShowModal,
    employeeId,
    avatar,
    setAvatar,
    handleAdd,
    handleEdit,
    onFinish,
    setEmployeePhoto,
    handleDelete,
    form,
    confirmLoading,
  } = useStaffOperate()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [filters, setFilters] = useState({})
  const [orgId, setOrgId] = useState<number>()
  const [filterForm] = Form.useForm()
  // 获取列表
  const fetchList = useCallback(() => {
    fetchStaffList({
      ...page,
      ...filters,
    })
  }, [fetchStaffList, filters, page])

  //详情
  const [detailVisible, setDetailVisible] = useState(false)
  const [detailForm] = Form.useForm()
  const [postVisible, setPostVisible] = useState(false)
  const [postForm] = Form.useForm()
  const [msg, setMsg] = useState()
  const [employeeInfo, setEmployeeInfo] = useState<any>()
  const onCancel = useCallback(() => {
    setDetailVisible(false)
    setMsg(undefined)
  }, [])

  // 条件查询
  const onFilterFinish = useCallback(() => {
    if (mobile) {
      window.history?.replaceState({}, '', window.location.pathname)
    }
    const values = filterForm.getFieldsValue()
    setFilters(values)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [filterForm, mobile])
  useEffect(() => {
    fetchList()
  }, [fetchList])

  //从岗位管理-员工管理-查看 跳转过来 打开详情
  useEffect(() => {
    if (mobile) {
      filterForm.setFieldsValue({
        searchKey: mobile,
      })
      setFilters((fs) => ({
        ...fs,
        searchKey: mobile,
      }))
    }
  }, [filterForm, mobile])
  useEffect(() => {
    if (!mobile) return
    if (staffList && staffList.length > 0) {
      const info: any = staffList[0]
      detailForm.setFieldsValue({
        ...info,
        certificateTypeName: CredentialsTypes.filter(
          (item: { value: any }) => item.value === info.certificateType,
        )[0]?.label,
        employeeEducationName: Educations.filter(
          (item: { value: any }) => item.value === info.employeeEducation,
        )[0]?.label,
        postName: info?.postEmployeeRelDTOs?.[0]?.postName,
      })
      setDetailVisible(true)
      setMsg(info.showImgPath + info.employeePhoto)
    }
  }, [detailForm, fetchList, mobile, staffList])

  //岗位分配
  const {
    Post: { usePostManageApi },
  } = useApi('Facility')
  const {
    postLevelOptions,
    fetchPostLevel,
    postOptions,
    fetchPostOption,
    relEmployeePost,
    allPostOptions,
    fetchAllPostOption,
  } = usePostManageApi()
  const [postLevel, setPostLevel] = useState<any>()
  const [isPostEdit, setIsPostEdit] = useState(false)
  useEffect(() => {
    fetchPostLevel()
  }, [fetchPostLevel])
  useEffect(() => {
    if (postLevel)
      fetchPostOption({
        postLevel,
      })
  }, [fetchPostOption, postLevel])
  useEffect(() => {
    fetchAllPostOption()
  }, [fetchAllPostOption])
  const onPostCancel = useCallback(() => {
    postForm.resetFields()
    setPostVisible(false)
    setPostLevel(undefined)
    setEmployeeInfo(undefined)
    setIsPostEdit(false)
  }, [postForm])
  const onPostFinish = useCallback(
    (values) => {
      console.log(values)
      const params = {
        employeeId: employeeInfo?.employeeId,
        employeeName: employeeInfo?.employeeName,
        employeeCode: employeeInfo?.employeeCode,
        postRel: [
          {
            postId: values.postId,
            postName: postOptions.filter((item: any) => item.value === values.postId)[0]?.label,
          },
        ],
      }
      relEmployeePost(params, () => {
        onPostCancel()
        fetchList()
      })
    },
    [employeeInfo, fetchList, onPostCancel, postOptions, relEmployeePost],
  )

  // 表格操作
  const handleTableAction = useCallback(
    (type: string, record) => {
      switch (type) {
        case 'edit':
          handleEdit(record)
          break
        case 'delete':
          handleDelete(record, () => {
            if (staffList.length === 1 && page.pageNum > 1) {
              setPage((p) => ({
                ...p,
                pageNum: p.pageNum - 1,
              }))
            } else {
              setFilters((v: any) => ({
                ...v,
              }))
            }
          })
          break
        case 'detail':
          detailForm.setFieldsValue({
            ...record,
            certificateTypeName: CredentialsTypes.filter(
              (item: { value: any }) => item.value === record.certificateType,
            )[0]?.label,
            employeeEducationName: Educations.filter(
              (item: { value: any }) => item.value === record.employeeEducation,
            )[0]?.label,
            postName: record?.postEmployeeRelDTOs?.[0]?.postName,
          })
          setDetailVisible(true)
          setMsg(record.showImgPath + record.employeePhoto)
          break
        case 'post':
          postForm.setFieldsValue({
            postLevel: record?.postEmployeeRelDTOs?.[0]?.postLevelId,
            postId: record?.postEmployeeRelDTOs?.[0]?.postId,
          })
          setPostVisible(true)
          setEmployeeInfo(record)
          setPostLevel(record?.postEmployeeRelDTOs?.[0]?.postLevelId)
          setIsPostEdit(!!record?.postEmployeeRelDTOs?.[0]?.postLevelId)
          break
        default:
          break
      }
    },
    [detailForm, handleDelete, handleEdit, page.pageNum, postForm, staffList.length],
  )
  // 表格操作栏
  const [columns] = useColumn({
    _columns,
    width: 110,
    actions: ['edit', 'delete', 'detail', 'post'],
    onClick: handleTableAction,
  })
  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add', 'import']}
            render={{
              import: (
                <Import
                  params={{
                    orgId,
                  }}
                  disabled={!orgId}
                  module="staff"
                  icon="import"
                  onSuccess={fetchList}
                >
                  <TreeSelect
                    treeData={orgTree}
                    style={{
                      width: 386,
                      marginBottom: 10,
                    }}
                    placeholder={t('$请先选择要导入员工数据所属的机构$')}
                    onSelect={(e: any) => {
                      setOrgId(+e)
                    }}
                  />
                </Import>
              ),
              add: (
                <Button type="primary" icon="add" onClick={() => handleAdd('add')}>
                  {t('$新增$')}
                </Button>
              ),
            }}
          />
        }
      >
        <Form form={filterForm} layoutMode="inline" width="100%">
          <Form.Item name="employeeOrg">
            <TreeSelect
              treeData={orgTree}
              style={{
                width: 160,
              }}
              placeholder={t('$选择机构$')}
              popupMatchSelectWidth={false}
              showSearch
              allowClear
              treeNodeFilterProp="title"
            />
          </Form.Item>
          <Form.Item name="postId">
            <Select
              options={allPostOptions}
              placeholder={t('$选择岗位$')}
              style={{
                width: 160,
              }}
              allowClear
            />
          </Form.Item>
          <Form.Item name="searchKey">
            <Query
              placeholder={t('$输入手机号码、员工姓名、证件号码、职务$')}
              style={{
                width: 335,
              }}
            />
          </Form.Item>
          <Button type="primary" onClick={onFilterFinish} icon="search">
            {t('$查询$')}
          </Button>
        </Form>
      </NewTitle>
      <Table
        columns={columns}
        dataSource={staffList}
        current={page.pageNum}
        pageSize={page.pageSize}
        total={total}
        onPageChange={setPage}
        loading={loading}
      />
      <OperateForm
        visible={showModal}
        employeeId={employeeId}
        avatar={avatar}
        form={form}
        onCancel={() => {
          setShowModal(false)
        }}
        orgTree={orgTree}
        onSuccess={(res, url) => {
          setEmployeePhoto(res)
          setAvatar(url)
        }}
        onFinish={(values) => {
          onFinish(values, fetchList)
        }}
        confirmLoading={confirmLoading}
      />

      <Modal
        open={detailVisible}
        title={t('$详情$')}
        width={560}
        onCancel={onCancel}
        footer={[
          <Button key="back" onClick={onCancel}>
            {t('$关闭$')}
          </Button>,
        ]}
      >
        <Form
          form={detailForm}
          data={detailData}
          layout={{
            labelCol: {
              span: 8,
            },
            wrapperCol: {
              span: 16,
            },
          }}
          row={{
            gutter: 10,
          }}
          col={{
            span: 12,
          }}
        >
          <Form.Item
            name="status"
            label={t('$人脸照片$')}
            labelCol={{
              span: 4,
            }}
          >
            <div className={styles.msgs}>
              {!!msg ? (
                <PreviewImg src={msg} width={107} height={77} />
              ) : (
                <Icon name="pic" color="#D3E9FB" size={20} />
              )}
            </div>
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        open={postVisible}
        title={t('$岗位分配$')}
        width={460}
        onCancel={onPostCancel}
        onOk={() => postForm.submit()}
      >
        <Form form={postForm} onFinish={onPostFinish}>
          <Form.Item
            name="postLevel"
            label={t('$岗位层级$')}
            rules={[
              {
                required: true,
                message: t('$请选择岗位层级$'),
              },
            ]}
          >
            <Select
              options={postLevelOptions}
              placeholder={t('$选择岗位层级$')}
              style={{
                width: 260,
              }}
              onChange={(v) => {
                setPostLevel(v)
                postForm.setFieldsValue({
                  postId: undefined,
                })
              }}
              disabled={isPostEdit}
            />
          </Form.Item>
          <Form.Item
            name="postId"
            label={t('$岗位角色$')}
            rules={[
              {
                required: true,
                message: t('$请选择岗位角色$'),
              },
            ]}
          >
            <Select
              options={postOptions}
              placeholder={t('$选择岗位角色$')}
              style={{
                width: 260,
              }}
              disabled={!postLevel}
            />
          </Form.Item>
        </Form>
      </Modal>
    </Main>
  )
}
export default Staff
