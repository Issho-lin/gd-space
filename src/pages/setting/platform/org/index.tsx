/*
 * @Author: linqibin
 * @Date: 2021-12-02 11:06:26
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-10 11:41:44
 * @Description: 组织机构
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useCallback, useState, useMemo } from 'react'
import {
  LeftLayoutTree,
  Button,
  Table,
  Upload,
  Query,
  Modal,
  FuncButton,
  TdStatusSpan,
  NewTitle,
} from '@/components'
import { Form, TreeSelect, Input } from 'antd'
import { useApi, useColumn, useFilters } from '@/hooks'
import { _columns, filtersOptions } from './const'
import styles from './index.module.less'
import LayoutWithFixedLeft from '@/layouts/withFixedLeft'
import { useCodeverStore } from '@store/codever'
import { useTranslation } from 'react-i18next'
const reconcileParentNode = (tree: any, id: number) => {
  let parentNode = null
  function loop(_tree: any) {
    for (const item of _tree) {
      if (item.orgId === id) {
        break
      }
      if (Array.isArray(item.children) && item.children.length > 0) {
        parentNode = item
        loop(item.children)
      }
    }
  }
  loop(tree)
  return parentNode
}
const Org: React.FC = () => {
  const { t } = useTranslation('platform')
  const { useOrgApi } = useApi('Org')
  const {
    fetchOrgList,
    orgList,
    total,
    dispatchAddOrUpdateOrg,
    dispatchInvokeOrg,
    orgTree,
    fetchOrgTree,
    loading,
    confirmLoading,
  } = useOrgApi()
  const codever = useCodeverStore((state) => state.codever)
  const [parentId, setParentId] = useState<number>()
  const [orgId, setOrgId] = useState<number>()
  const [filters, setFilters] = useState({})
  const [isEdit, setIsEdit] = useState(false)
  const [parentOrgInForm, setParentOrgInForm] = useState<any>(0)
  const [showModal, setShowModal] = useState(false)
  const [companyLogo, setCompanyLogo] = useState<string>()
  const [secondCompanyLogo, setCompanySecLogo] = useState<string>()
  const [webTabIcon, setWebTabIcon] = useState<string>()
  const [showLogoPath, setShowLogoPath] = useState<string>()
  const [showSecLogoPath, setShowSecLogoPath] = useState<string>()
  const [showIconPath, setShowIconPath] = useState<string>()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [form] = Form.useForm()
  const [filterForm] = Form.useForm()
  const [status, setStatus] = useState<number>()

  // const [size] = useResize()

  const showParentSelector = useMemo(() => {
    if (!orgTree || !orgId) {
      return true
    }
    const parentNode = reconcileParentNode(orgTree, orgId)
    return parentNode !== null && !!parentOrgInForm
  }, [orgId, orgTree, parentOrgInForm])
  const fetchList = useCallback(() => {
    if (!parentId) {
      return
    }
    fetchOrgList({
      parentId,
      ...page,
      ...filters,
      status,
    })
  }, [parentId, fetchOrgList, page, filters, status])
  const handleSearch = useCallback(() => {
    const values = filterForm.getFieldsValue()
    setFilters(values)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [filterForm])
  const handleAdd = useCallback(() => {
    setShowModal(true)
    setOrgId(undefined)
    setParentOrgInForm(parentId)
    setCompanyLogo('')
    setCompanySecLogo('')
    setWebTabIcon('')
    setShowIconPath('')
    setShowLogoPath('')
    setShowSecLogoPath('')
    setIsEdit(false)
    form.resetFields()
    form.setFieldsValue({
      parentId,
    })
  }, [form, parentId])
  const handleFuncClick = useCallback(
    (type) => {
      if (type === 'add') {
        handleAdd()
      }
    },
    [handleAdd],
  )
  const handleEdit = useCallback(
    (record) => {
      setIsEdit(true)
      setOrgId(record.orgId)
      setParentOrgInForm(record.parentId)
      setShowModal(true)
      setCompanyLogo(record.companyLogo)
      setCompanySecLogo(record.secondCompanyLogo)
      setWebTabIcon(record.webTabIcon)
      setShowLogoPath(record.imagePath + record.companyLogo)
      setShowSecLogoPath(record.imagePath + record.secondCompanyLogo)
      setShowIconPath(record.imagePath + record.webTabIcon)
      form.setFieldsValue(record)
    },
    [form],
  )
  const handleInvoke = useCallback(
    (record) => {
      dispatchInvokeOrg(
        {
          orgId: record.orgId,
          orgName: record.orgName,
          status: record.status === 1 ? 0 : 1,
        },
        {
          onSuccess: fetchList,
        },
      )
    },
    [dispatchInvokeOrg, fetchList],
  )
  const handleTableAction = useCallback(
    (type: string, record) => {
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

  // 配置表格过滤项
  const [filterColumn] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'status',
        title: t('$状态$'),
        ellipsis: true,
        // fixed: 'right',
        // width: size > 1800 ? 80 : 60,
        filters: filtersOptions,
        onFilter: (v: number) => {
          setStatus(v !== -1 ? v : undefined)
          setFilters((p: any) => ({
            ...p,
          }))
          setPage((p) => ({
            ...p,
            pageNum: 1,
          }))
        },
        render: (text: number) => {
          return <TdStatusSpan status={text} />
        },
      },
    ],
  })
  const [columns] = useColumn({
    _columns: filterColumn,
    actions: ['edit', 'invoke'],
    width: 160,
    onClick: handleTableAction,
    fixed: 'right',
  })
  const onFinish = useCallback(
    (values) => {
      dispatchAddOrUpdateOrg(
        {
          ...values,
          orgId,
          companyLogo,
          secondCompanyLogo,
          webTabIcon,
          parentName: undefined,
        },
        {
          onSuccess: () => {
            fetchList()
            fetchOrgTree()
            setShowModal(false)
          },
        },
      )
    },
    [
      companyLogo,
      secondCompanyLogo,
      dispatchAddOrUpdateOrg,
      fetchList,
      fetchOrgTree,
      orgId,
      webTabIcon,
    ],
  )
  useEffect(() => {
    fetchList()
  }, [fetchList])
  useEffect(() => {
    fetchOrgTree()
  }, [fetchOrgTree])
  useEffect(() => {
    if (!parentId && orgTree.length > 0) {
      setParentId(orgTree[0].orgId)
    }
  }, [parentId, orgTree])
  return (
    <>
      <LayoutWithFixedLeft
        tree={
          <LeftLayoutTree
            treeData={orgTree}
            defaultExpandAll={true}
            onSelect={(id) => {
              setParentId(id)
              setPage((p) => ({
                ...p,
                pageNum: 1,
              }))
            }}
          />
        }
        treeContainerStyle={{
          padding: 0,
        }}
      >
        <>
          <NewTitle renderOperate={<FuncButton code={['add']} onClick={handleFuncClick} />}>
            <Form layout="inline" form={filterForm}>
              {/* <Form.Item name="status">
                <Select style={{ width: 140, height: 32 }} placeholder="请选择状态" allowClear>
                  {statusOptions.map((item) => (
                    <Select.Option key={item.value} value={item.value}>
                      {item.label}
                    </Select.Option>
                  ))}
                </Select>
               </Form.Item> */}
              <Form.Item name="orgName">
                <Query
                  placeholder={t('$请输入机构名称$')}
                  style={{
                    width: 180,
                  }}
                />
              </Form.Item>{' '}
              <Button type="primary" icon="search" onClick={handleSearch}>
                {t('$查询$')}
              </Button>
            </Form>
          </NewTitle>
          <Table
            columns={columns}
            dataSource={orgList}
            onPageChange={setPage}
            total={total}
            current={page.pageNum}
            pageSize={page.pageSize}
            scrollX={700}
            loading={loading}
          />
        </>
      </LayoutWithFixedLeft>
      <Modal
        open={showModal}
        onCancel={() => {
          setShowModal(false)
        }}
        onOk={() => {
          form.submit()
        }}
        title={`${orgId ? t('$编辑$') : t('$新增$')}${t('$机构$')}`}
        width={590}
        confirmLoading={confirmLoading}
        centered={!parentOrgInForm}
      >
        <div className={styles['form-modal']}>
          <Form
            labelCol={{
              span: 7,
            }}
            wrapperCol={{
              span: 14,
            }}
            onFinish={onFinish}
            form={form}
          >
            <Form.Item
              name="parentId"
              label={t('$上级机构$')}
              style={{
                display: showParentSelector ? 'block' : 'none',
              }}
            >
              <TreeSelect
                treeData={orgTree}
                allowClear={!isEdit}
                placeholder={t('$请选择上级机构$')}
                onChange={setParentOrgInForm}
                popupMatchSelectWidth={false}
                dropdownStyle={{
                  paddingRight: 10,
                }}
                showSearch
                treeNodeFilterProp="title"
              />
            </Form.Item>
            {!showParentSelector && !!parentOrgInForm && (
              <Form.Item label={t('$上级机构$')} name="parentName">
                <span>{form.getFieldValue('parentName')}</span>
              </Form.Item>
            )}
            {!!orgId && (
              <Form.Item name="orgCode" label={t('$机构编号$')}>
                <span>{form.getFieldValue('orgCode')}</span>
              </Form.Item>
            )}
            <Form.Item
              name="orgName"
              label={t('$机构名称$')}
              rules={[
                {
                  required: true,
                },
              ]}
            >
              <Input placeholder={t('$请输入机构名称$')} />
            </Form.Item>
            {!parentOrgInForm && (
              <>
                {codever !== 'ZX' && (
                  <>
                    <Form.Item
                      name="logo"
                      label={t('$浅色版logo$')}
                      className="logo-item"
                      help={t('$*显示于网站导航栏, 建议尺寸329x43px$')}
                    >
                      <Upload
                        className={styles['logo-uploader']}
                        size={90}
                        imgUrl={showLogoPath}
                        onSuccess={setCompanyLogo}
                      />
                    </Form.Item>
                    <Form.Item
                      name="secondCompanyLogo"
                      label={t('$深色版logo$')}
                      className="logo-item"
                      help={t('$*显示于网站导航栏, 建议尺寸329x43px$')}
                    >
                      <Upload
                        className={styles['logo-uploader']}
                        size={90}
                        imgUrl={showSecLogoPath}
                        onSuccess={setCompanySecLogo}
                      />
                    </Form.Item>
                  </>
                )}
                <Form.Item
                  name="companyName"
                  label={t('$企业名称$')}
                  className="companyName-item"
                  help={t('$*显示于导航栏左边，作用于网站名称$')}
                >
                  <Input placeholder={t('$请输入企业名称$')} />
                </Form.Item>
                {codever !== 'ZX' && (
                  <Form.Item
                    name="favicon"
                    label={t('$web标签图标$')}
                    help={t('$*显示于浏览器页签， 建议尺寸16x16px至32x32px$')}
                    className="favicon-item"
                  >
                    <Upload
                      className={styles['favicon-uploader']}
                      size={50}
                      imgUrl={showIconPath}
                      onSuccess={setWebTabIcon}
                    />
                  </Form.Item>
                )}
                <Form.Item name="webTabName" label={t('$web标签名称$')}>
                  <Input placeholder={t('$请输入web标签名称$')} />
                </Form.Item>
              </>
            )}
          </Form>
        </div>
      </Modal>
    </>
  )
}
export default Org
