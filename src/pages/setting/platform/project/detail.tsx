/*
 * @Author: liuyue
 * @Date: 2022-04-26 12:19:20
 * @LastEditors: liuyue
 * @LastEditTime: 2024-10-09 17:33:33
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './detail.module.less'
import cx from 'classnames'
import { Drawer, TdWithCopy, FuncButton, Button, Table, Search, Modal } from '@/components'
import { Col, message, Row } from 'antd'
import { detailInfo, authColumns } from './const'
import { useApi, useColumn, useResize } from '@/hooks'
import { useState, useCallback, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
export const Detail: React.FC<{
  visibility: boolean
  onCloseDetail: () => void
  projDetailInfo: any
  handleEdit: (v: any) => void
  handleDelete: (v: any) => void
  updataList: (v: any) => void
}> = ({ visibility, onCloseDetail, projDetailInfo, handleEdit, updataList }) => {
  const { t } = useTranslation('platform')
  const {
    useProjectEmployeeListAPi,
    useAddProjectEmployeeApi,
    useDeleteProjectEmployeeApi,
    // useProjectApi,
    useProjectEmployeeSearchListAPi,
  } = useApi('Project')
  const { projectAllAuthList, projectAuthList, fetchProjectEmployeeList, loading } =
    useProjectEmployeeListAPi()
  const {
    projectAllAuthSearchList,
    setProjectAllAuthSearchList,
    fetchProjectEmployeeSearchList,
    loading: searchLoading,
  } = useProjectEmployeeSearchListAPi()
  const { addProjectEmployee } = useAddProjectEmployeeApi()
  const { deleteProjectEmployee } = useDeleteProjectEmployeeApi()

  // const { dispatchInvokeProject } = useProjectApi()

  const [peopleAddList, setPeopleAddList] = useState<any[]>([])
  const [selectedAddKeys, setSelectedAddKeys] = useState<any[]>([])
  const [size] = useResize()
  const [showModel, setShowModel] = useState(false)
  const [searchVal, setSearchVal] = useState('')
  const [searchKey, setSearchKey] = useState('')
  const fetchList = useCallback(
    (type?: number, searchk?: string) => {
      if (projDetailInfo) {
        fetchProjectEmployeeList({
          tenantId: projDetailInfo?.tenantId,
          orgId: projDetailInfo?.orgId,
          type: type,
          projectId: projDetailInfo?.projectId,
          searchKey: searchk,
        })
      }
    },
    [fetchProjectEmployeeList, projDetailInfo],
  )
  useEffect(() => {
    fetchList(1)
  }, [fetchList])
  useEffect(() => {
    const ary: any = []
    projectAllAuthList
      .filter((item) => item.proEmployeeId !== null)
      .forEach((j) => {
        ary.push(j.employeeId)
      })
    console.log(ary, 'ary')
    setSelectedAddKeys(ary)
  }, [projectAllAuthList])

  //删除授权
  const handleAction = useCallback(
    (type, record) => {
      if (type === 'delete') {
        deleteProjectEmployee(
          {
            idList: [record.id],
          },
          () => {
            fetchList(1)
          },
        )
      }
    },
    [deleteProjectEmployee, fetchList],
  )
  const [columns] = useColumn({
    _columns: authColumns,
    width: 65,
    actions: ['delete'],
    onClick: handleAction,
    fixed: 'right',
  })

  //详情已选中改变
  const onEquipmentChange = useCallback((selectedRowKeys: any[], selectedRows: any[]) => {
    setPeopleAddList(selectedRows)
    setSelectedAddKeys(selectedRowKeys)
  }, [])

  //打开授权列表
  const addAuthPeople = useCallback(() => {
    fetchList(2)
    setShowModel(true)
  }, [fetchList])

  //关闭授权列表
  const onCancel = useCallback(() => {
    setShowModel(false)
    setSelectedAddKeys([])
    setPeopleAddList([])
    setSearchVal('')
    setSearchKey('')
  }, [])

  //添加授权
  const onOk = useCallback(() => {
    const list = peopleAddList.map((item) => {
      return {
        employeeId: item.employeeId,
        id: item.id,
        delFlag: item.delFlag,
      }
    })
    if (list.length === 0) {
      message.warning(t('$请选择授权用户!$'))
      return
    }
    addProjectEmployee(
      {
        authorizeRequestList: list,
        orgId: projDetailInfo?.orgId,
        projectId: projDetailInfo?.projectId,
      },
      () => {
        onCancel()
        fetchList(1)
      },
    )
  }, [
    addProjectEmployee,
    fetchList,
    onCancel,
    peopleAddList,
    projDetailInfo?.orgId,
    projDetailInfo?.projectId,
    t,
  ])
  const handleSearch = useCallback(() => {
    setSearchKey(searchVal)
    if (projDetailInfo) {
      if (searchVal) {
        fetchProjectEmployeeSearchList({
          tenantId: projDetailInfo?.tenantId,
          orgId: projDetailInfo?.orgId,
          type: 2,
          projectId: projDetailInfo?.projectId,
          searchKey: searchVal,
        })
      } else {
        setProjectAllAuthSearchList([])
      }
    }
  }, [fetchProjectEmployeeSearchList, projDetailInfo, searchVal, setProjectAllAuthSearchList])

  //搜索后过滤数据 直接修改projectUnAuthList会导致选中失效
  useEffect(() => {
    if (searchKey && projectAllAuthSearchList) {
      const searchAry: any[] = [] //搜索的idlist
      const deleteAry: any[] = [] //搜索后需要隐藏的数据
      projectAllAuthSearchList.map((item: any) => {
        searchAry.push(item.employeeId)
      })
      projectAllAuthList.map((item: any) => {
        if (!searchAry.includes(item.employeeId)) {
          deleteAry.push(item.employeeId)
        }
      })
      deleteAry.forEach((id) => {
        const node: any = document.getElementsByClassName(id)[0]
        if (node && node.style) {
          node.style.display = 'none'
        }
      })
      searchAry.forEach((id) => {
        const node: any = document.getElementsByClassName(id)[0]
        if (node && node.style) {
          node.style.display = 'table-row'
        }
      })
    } else {
      //把原始数据全部显示
      const originAry: any[] = []
      projectAllAuthList.map((item: any) => {
        originAry.push(item.employeeId)
      })
      originAry.forEach((id) => {
        const node: any = document.getElementsByClassName(id)[0]
        if (node && node.style) {
          node.style.display = 'table-row'
        }
      })
    }
  }, [projectAllAuthList, projectAllAuthSearchList, searchKey])

  //禁用
  // const handleInvoke = useCallback(() => {
  //   dispatchInvokeProject(
  //     {
  //       projectId: projDetailInfo?.projectId,
  //       status: projDetailInfo?.status ? 0 : 1,
  //     },
  //     {
  //       onSuccess: () => updataList(projDetailInfo.projectId),
  //     },
  //   )
  // }, [dispatchInvokeProject, projDetailInfo, updataList])

  const onGetCheckboxProps = useCallback(
    (record) => ({
      disabled: !!record.proEmployeeId, //设置已添加的禁用
    }),
    [],
  )
  return (
    <Drawer
      open={visibility}
      width={930}
      onClose={onCloseDetail}
      forceRender
      title={t('$关联用户$')}
      zIndex={99}
    >
      <div className={styles.projectDetail}>
        {/* <div
          className={styles.title}
          style={{
            marginTop: '6px',
          }}
         >
          {t('$项目信息$')}
          <FuncButton
            code={['edit']}
            render={{
              edit: (
                <Button
                  type="primary"
                  icon="edit"
                  onClick={() => {
                    handleEdit(projDetailInfo)
                    updataList(projDetailInfo.projectId)
                  }}
                >
                  {t('$编辑$')}
                </Button>
              ),
            }}
          />
         </div>
         <div className={styles.content}>
          <div className={styles.info}>
            <Row gutter={[16, 14]}>
              {projDetailInfo &&
                detailInfo?.map((o: any) => (
                  <Col className="gutter-row" span={8} key={o.value}>
                    <span className={styles.label}>{o.label}：</span>
                    <div className={cx(styles.value, size < 1950 ? styles.ellipsis : '')}>
                      <TdWithCopy>
                        {o && o.map
                          ? o.map[projDetailInfo[o.value]]
                          : (projDetailInfo[o.value] || projDetailInfo[o.value] === 0
                              ? projDetailInfo[o.value] + (o.unit || '')
                              : '--') + (o.subValue ? ' , ' + projDetailInfo[o.subValue] : '')}
                      </TdWithCopy>
                    </div>
                  </Col>
                ))}
            </Row>
          </div>
         </div> */}

        <div
          className={styles.title}
          style={{
            marginTop: '6px',
            float: 'right',
          }}
        >
          {/* {t('$项目授权$')} */}
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button icon="add" type="primary" onClick={addAuthPeople}>
                  {t('$添加授权用户$')}
                </Button>
              ),
            }}
          />
        </div>

        <Table
          columns={columns}
          dataSource={projectAuthList}
          rowKey={(record) => record.id}
          pagination={false}
          scrollY={'calc(100vh - 200px)'}
          order
          // loading={loading}
        />

        <Modal
          open={showModel}
          onOk={onOk}
          onCancel={onCancel}
          title={t('$添加授权用户$')}
          width={830}
          styles={{
            body: {
              maxHeight: 650,
              overflow: 'auto',
            },
          }}
          className={'add-authPeople-modal'}
        >
          <Search
            style={{
              width: 248,
              marginBottom: '13px',
            }}
            placeholder={t('$搜索员工姓名/电话号码$')}
            onSearch={handleSearch}
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
          />
          <Table
            columns={authColumns}
            dataSource={searchKey ? projectAllAuthSearchList : projectAllAuthList}
            rowKey={(record) => record.employeeId}
            pagination={false}
            scrollY={320}
            scrollX={800}
            rowSelection={{
              type: 'checkbox',
              onChange: onEquipmentChange,
              hideSelectAll: true,
              selectedRowKeys: selectedAddKeys,
              getCheckboxProps: onGetCheckboxProps,
              columnWidth: 20,
            }}
            rowClassName={(record: any) => {
              return !!record.proEmployeeId ? 'projectTab disabled' : 'projectTab'
            }}
            loading={loading || searchLoading}
            virtual={true}
          />
        </Modal>
      </div>
    </Drawer>
  )
}
