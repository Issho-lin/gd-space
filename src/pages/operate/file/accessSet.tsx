/* eslint-disable @typescript-eslint/no-unused-vars */
/*
 * @Author: liuyue
 * @Date: 2022-07-07 16:44:31
 * @LastEditors: liuyue
 * @LastEditTime: 2022-08-22 14:37:03
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Form, Icon, Modal, Search, Select, Table, Button } from '@/components'
import { useApi } from '@/hooks'
import { Dropdown, Menu, Tree, Upload } from 'antd'
import { DeleteOutlined, FileOutlined, UploadOutlined } from '@ant-design/icons'
import React, { useCallback, useEffect, useState } from 'react'
import styles from './accessSet.module.less'
import { _columns } from './const'
import type { RcFile, UploadFile } from 'antd/lib/upload/interface'

const AccessSet: React.FC<{
  accessOpen: boolean
  onAccessCancel: () => void
  onAccessOk: (values: {
    fileClassify: number
    userIds: string
    fileList: UploadFile<any>[]
  }) => void
  defaultAccess: any
  fileTypeOptions: any
  isEdit: boolean
}> = ({ accessOpen, onAccessCancel, onAccessOk, defaultAccess, fileTypeOptions, isEdit }) => {
  const [form] = Form.useForm()

  const { useFetchOrgTreeApi } = useApi('Common')
  const { orgTree, fetchOrgTree } = useFetchOrgTreeApi()

  useEffect(() => {
    fetchOrgTree({ haveIcon: true })
  }, [fetchOrgTree])

  const [fileList, setFileList] = useState<UploadFile<any>[]>([])
  const [showFileList, setShowFileList] = useState(false)

  const [selectOrg, setSelectOrg] = useState<any[]>([])
  const [showTree, setShowTree] = useState(false)

  const { useStaffAPi } = useApi('Staff')
  const { fetchStaffList, setStaffList, staffList, total } = useStaffAPi()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [searchKey, setSearchKey] = useState('')
  const [searchVal, setSearchVal] = useState('')

  const [selStaff, setSelStaff] = useState<any[]>([])
  const [orgTreeShow, setOrgTreeShow] = useState<any[]>([])

  useEffect(() => {
    if (defaultAccess.fileClassify) {
      form.setFieldsValue({ fileType: defaultAccess.fileClassify.toString() })
    }
  }, [defaultAccess, form])

  useEffect(() => {
    setSelStaff(defaultAccess.userIds)

    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [defaultAccess])

  //权限弹窗
  const onOk = useCallback(() => {
    form.submit()
  }, [form])

  const onCancel = useCallback(() => {
    form.resetFields()
    onAccessCancel()
    setSelStaff([])

    setSearchKey('')
    setSearchVal('')
    setFileList([])

    setTimeout(() => {
      setStaffList([])
      setOrgTreeShow([])
    }, 300)
  }, [form, onAccessCancel, setStaffList])

  const onFormFinish = useCallback(
    (values) => {
      onAccessOk?.({
        fileClassify: parseInt(values?.fileType, 10),
        userIds: selStaff.join(','),
        fileList,
      })
      onCancel()
    },
    [fileList, onAccessOk, onCancel, selStaff],
  )

  //机构选择、默认值
  const onSelect = useCallback((ids) => {
    if (!ids.length) {
      return
    }
    setPage((p) => ({ ...p, pageNum: 1 }))
    setSelectOrg(ids)
  }, [])

  useEffect(() => {
    if (accessOpen) {
      setPage((p) => ({ ...p, pageNum: 1 }))
      setSelectOrg([orgTree[0]?.orgId])
      setShowTree(true)
      setOrgTreeShow(orgTree)
    }
  }, [orgTree, accessOpen])

  //员工列表
  const fetchList = useCallback(() => {
    if (selectOrg.length > 0) {
      fetchStaffList({
        ...page,
        searchKey: searchKey,
        employeeOrg: selectOrg ? selectOrg[0] : null,
        employeeIds: selStaff.join(','),
      })
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchStaffList, page, searchKey, selectOrg])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const handleSearch = useCallback((val) => {
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
    setSearchVal(val)
    setSearchKey(val)
  }, [])

  const addStaff = useCallback(
    (userId) => {
      if (userId && !selStaff.includes(userId)) {
        selStaff.push(userId)
        setSelStaff([...selStaff])
      }
    },
    [selStaff],
  )

  const deleteStaff = useCallback(
    (userId) => {
      if (userId && selStaff.includes(userId)) {
        selStaff.forEach((item, idx) => {
          if (item === userId) {
            selStaff.splice(idx, 1)
            setSelStaff([...selStaff])
          }
        })
      }
    },
    [selStaff],
  )

  const onStaffSelect = useCallback(
    (record: any, selected) => {
      console.log(record, selected)

      if (selected) {
        addStaff(record.employeeId)
      }

      if (!selected) {
        deleteStaff(record.employeeId)
      }
    },
    [addStaff, deleteStaff],
  )

  const onStaffSelectAll = useCallback(
    (selected, selectedRows, changeRows) => {
      console.log(selected, selectedRows, changeRows)

      if (selected) {
        changeRows.forEach((record: any) => {
          addStaff(record.employeeId)
        })
      } else {
        changeRows.forEach((record: any) => {
          deleteStaff(record.employeeId)
        })
      }
    },
    [addStaff, deleteStaff],
  )

  const beforeUpload = useCallback((_file: RcFile, list: RcFile[]) => {
    setFileList(list)
  }, [])

  const customRequest = useCallback(() => {
    // 空方法，取消默认上传行为
  }, [])

  return (
    <Modal
      open={accessOpen}
      onOk={onOk}
      onCancel={onCancel}
      title={'选择文件可见权限'}
      width={960}
      className={styles['file-access-modal']}
      okButtonProps={{ disabled: selStaff.length === 0 || fileList.length === 0 }}
    >
      <div className={styles.top}>
        {!isEdit && (
          <div className={styles.uploader}>
            <Upload
              beforeUpload={beforeUpload}
              multiple
              customRequest={customRequest}
              itemRender={() => null}
            >
              <Button icon={<UploadOutlined />}>选择文件</Button>
            </Upload>
            {!!fileList.length ? (
              <Dropdown
                open={showFileList}
                // trigger={['click']}
                onOpenChange={(e) => setShowFileList(e)}
                overlay={
                  <Menu className={styles['file-list']}>
                    {fileList.map((item) => (
                      <Menu.Item key={item.uid} className={styles['file-item']}>
                        <div className={styles['file-left']}>
                          <FileOutlined />
                          <span className={styles['file-name']} title={item.name}>
                            {item.name}
                          </span>
                        </div>
                        <DeleteOutlined
                          onClick={() => {
                            setFileList((list) => {
                              return list.filter((li) => li.uid !== item.uid)
                            })
                          }}
                        />
                      </Menu.Item>
                    ))}
                  </Menu>
                }
              >
                <div className={styles.tip}>已选择{fileList.length}个文件</div>
              </Dropdown>
            ) : (
              <div className={styles.tip}>未选择文件</div>
            )}
          </div>
        )}
        <Form
          form={form}
          layout={{ labelCol: { span: 6 }, wrapperCol: { span: 14 } }}
          onFinish={onFormFinish}
          className={styles['add-form']}
          width={337}
        >
          <Form.Item
            key="fileType"
            name="fileType"
            // fieldKey="fileType"
            label={'文件类型'}
            rules={[{ required: true, message: '请选择文件类型' }]}
          >
            <Select
              placeholder={'请选择文件类型'}
              options={fileTypeOptions}
              style={{ width: 247, height: 32 }}
            />
          </Form.Item>
        </Form>
        {/* <form className={styles['file-chooser-form']}>
          <label className={styles['file-chooser-label']} htmlFor="fileUpload">选择文件</label>
          <input type="file" id="fileUpload" multiple className={styles['file-chooser']}/>
        </form> */}
      </div>
      <div className={styles.left}>
        <div className={styles.left_t}>
          <Icon name="product" color="#4C4949" />
          <span>选择组织</span>
        </div>

        <div className={styles.left_b}>
          {showTree && (
            <Tree
              showIcon
              treeData={orgTreeShow}
              onSelect={onSelect}
              defaultExpandAll={true}
              showLine={false}
              selectedKeys={selectOrg}
            />
          )}
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.filter}>
          <div className={styles.title}>人员列表</div>
          <Search
            style={{ width: 270 }}
            placeholder="人员名称/手机号码/职位/证件号码 "
            onSearch={handleSearch}
            value={searchVal}
            onChange={(e: any) => setSearchVal(e.target.value)}
          />
        </div>

        <Table
          columns={_columns}
          dataSource={staffList}
          scrollY={staffList && staffList.length > 7 ? 300 : ''}
          total={total}
          current={page.pageNum}
          pageSize={page.pageSize}
          onPageChange={setPage}
          rowKey={(record: any) => record.employeeId}
          rowSelection={{
            type: 'checkbox',
            onSelect: onStaffSelect,
            onSelectAll: onStaffSelectAll,
            hideSelectAll: false,
            selectedRowKeys: selStaff,
          }}
        />
      </div>
    </Modal>
  )
}

export default AccessSet
