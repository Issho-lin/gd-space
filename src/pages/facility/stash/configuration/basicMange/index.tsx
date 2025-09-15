/*
 * @Author: liuyue
 * @Date: 2023-07-04 15:44:27
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 16:36:21
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, FuncButton, Select } from '@/components'
import styles from './index.module.less'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Input, Radio, Switch, Table, message } from 'antd'
import { useApi, useColumn } from '@/hooks'
import { _columns } from './const'
import React from 'react'
import PersonSelect from '@/pages/facility/components/PersonSelect'

interface Item {
  employees: any[]
  posts: any[]
  projectId: any
  id: any
  isDefault?: number
}

interface EditableRowProps {
  index: number
}

const EditableRow: React.FC<EditableRowProps> = ({ index, ...props }) => {
  return <tr {...props} />
}

interface EditableCellProps {
  title: React.ReactNode
  editable: boolean
  children: React.ReactNode
  dataIndex: keyof Item
  record: Item
  handleSave: (record: any) => void
  isEdit: boolean
  projectSeled?: any[]
  projectOptions?: any[]
}

const EditableCell: React.FC<EditableCellProps> = ({
  title,
  editable,
  children,
  dataIndex,
  record,
  handleSave,
  isEdit,
  projectOptions,
  projectSeled,
  ...restProps
}) => {
  const [showPerson, setShowPerson] = useState(false)
  const [personList, setPersonList] = useState<any[]>([])

  const [projectId, setProjectId] = useState<any>()

  //回显已设置的数据
  useEffect(() => {
    if (title === '*审批人') {
      const ary: any = []
      const employeeList = record?.employees || []
      const roleList = record?.posts || []

      ary.push(
        employeeList?.map((item: any) => ({
          id: item.employeeId,
          name: item.employeeName,
          type: 'employee',
          key: `employee_${item.employeeId}`,
        })),
      )

      ary.push(
        roleList?.map((item: any) => ({
          id: item.postId,
          name: item.postName,
          type: 'role',
          key: `role_${item.postId}`,
        })),
      )
      setPersonList(ary.flat())
    }
  }, [record?.employees, record?.posts, title])

  const [editing] = useState(true)

  useEffect(() => {
    if (editing && dataIndex && record) {
      setProjectId(projectId || record?.projectId)
    }
  }, [dataIndex, editing, projectId, record])

  //项目选择
  const onProjectChange = useCallback(
    (value) => {
      if (projectSeled?.includes(value)) {
        message.error('项目名称重复')
        setProjectId(record.projectId ? record?.projectId : '')
        handleSave?.({
          projectId: record?.projectId ? record?.projectId : undefined,
          id: record?.id,
        })
        return
      }
      setProjectId(value)
      handleSave?.({ projectId: value, id: record?.id })
    },
    [handleSave, projectSeled, record],
  )

  //审批人选择
  const onPersonSelect = useCallback(
    (value: any) => {
      setPersonList(value)
      setShowPerson(false)
      const employees = value
        .filter((item: { type: string }) => item.type === 'employee')
        .map((item: { id: any; name: any }) => ({
          employeeId: item.id,
          employeeName: item.name,
        }))

      const posts = value
        .filter((item: { type: string }) => item.type === 'role')
        .map((item: { id: any; name: any }) => ({
          postId: item.id,
          postName: item.name,
        }))

      handleSave?.({ employees, posts, id: record?.id })
    },
    [handleSave, record?.id],
  )

  let childNode = children

  //审批人显示
  const approveName = useMemo(() => {
    return personList
      ?.map((item) => {
        return item.name
      })
      ?.join(',')
  }, [personList])

  if (editable) {
    childNode = editing ? (
      <div>
        {title === '*项目名称' ? (
          <Select
            options={projectOptions}
            placeholder="请选择"
            onChange={onProjectChange}
            disabled={!isEdit}
            value={projectId}
            style={{ width: 200 }}
          />
        ) : (
          <div className={styles.addPerson}>
            {isEdit && (
              <div onClick={() => setShowPerson(true)} className={styles.select}>
                选择
              </div>
            )}{' '}
            {approveName}
          </div>
        )}
      </div>
    ) : (
      <div className="editable-cell-value-wrap" style={{ paddingRight: 24 }}>
        {children}
      </div>
    )
  }

  return (
    <>
      <td {...restProps}>{childNode}</td>
      {title === '*审批人' && showPerson && (
        <PersonSelect
          visible={showPerson}
          onCancel={() => setShowPerson(false)}
          onSubmit={onPersonSelect}
          selectedList={personList}
        />
      )}
    </>
  )
}

const BasicMange: React.FC = () => {
  const {
    StashBasic: { useBasicSetApi },
  } = useApi('Facility')
  const { basicSet, fetchBasicPages, updataBasic } = useBasicSetApi()

  //项目
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const [basicSetId, setBasicSetId] = useState<any>()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  //场景
  const { useFetchConstantsApi } = useApi('Common')
  const { fetchConstants, constants } = useFetchConstantsApi()

  const scene = useMemo(() => {
    return constants.map((item) => {
      return {
        label: item.name,
        value: item.id,
      }
    })
  }, [constants])

  useEffect(() => {
    fetchConstants({
      constantsType: 'storehouse.cfgscene',
    })
  }, [fetchConstants])

  useEffect(() => {
    fetchBasicPages()
  }, [fetchBasicPages])

  const [isEdit, setIsEdit] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [zeroStockReqAppDisplay, setZeroStockReqAppDisplay] = useState(0)
  const [approveTimeoutTime, setApproveTimeoutTime] = useState('')
  const [suitScene, setSuitScene] = useState([])

  const components = {
    body: {
      row: EditableRow,
      cell: EditableCell,
    },
  }

  //审批人设置列表
  const [approveList, setApproveList] = useState<any[]>([])
  const [addId, setAddId] = useState<any>(-1)

  //新增
  const onApproveAdd = useCallback(() => {
    const newData = {
      projectId: undefined,
      employees: [],
      posts: [],
      id: addId,
    }
    setApproveList((p) => {
      return [newData, ...p]
    })
  }, [addId])

  //列表显变更
  const handleSave = useCallback((row: any) => {
    setApproveList((p) => {
      return p.map((item) => {
        if (item.id === row.id) {
          return { ...item, ...row }
        }
        return item
      })
    })
  }, [])

  const column = useMemo(() => {
    const projectSeled = approveList.map((item) => item.projectId).filter((item) => !!item)
    const ary = _columns.map((col) => {
      if (!col.editable) {
        return col
      }
      return {
        ...col,
        onCell: (record: any) => ({
          record,
          editable: col?.editable,
          title: col.title,
          dataIndex: col.key,
          handleSave: handleSave,
          isEdit: isEdit,
          projectSeled,
          projectOptions,
        }),
      }
    })

    return ary
  }, [approveList, handleSave, isEdit, projectOptions])

  const handleAction = useCallback((type: string, record: any) => {
    //列表项删除
    if (type === 'delete') {
      setApproveList((p) => {
        return p.filter((item) => item.id !== record.id)
      })
    }
  }, [])

  const [columns] = useColumn({
    _columns: column,
    actions: ['delete'],
    fixed: 'right',
    onClick: handleAction,
    width: 80,
    disabled: (item) => {
      return !isEdit && item === 'delete'
    },
  })

  //最外层取消时重置为原始数据
  const reset = useCallback(() => {
    setIsOpen(basicSet?.approveTimeoutAutoShutdown === 1)
    setZeroStockReqAppDisplay(basicSet?.zeroStockReqAppDisplay)
    setApproveTimeoutTime(basicSet?.approveTimeoutTime)
    setSuitScene(
      basicSet?.suitScene
        ? basicSet?.suitScene?.split(',').map((item: any) => (item !== '' ? Number(item) : ''))
        : [],
    )
    setApproveList(
      basicSet?.approvalList.map((item: any) => {
        return { ...item, id: item.projectId }
      }),
    )
    setBasicSetId(basicSet?.id)
  }, [
    basicSet?.approvalList,
    basicSet?.approveTimeoutAutoShutdown,
    basicSet?.approveTimeoutTime,
    basicSet?.id,
    basicSet?.suitScene,
    basicSet?.zeroStockReqAppDisplay,
  ])

  useEffect(() => {
    if (basicSet) {
      reset()
    }
  }, [basicSet, reset])

  const onCancel = useCallback(() => {
    setIsEdit(false)
    reset()
  }, [reset])

  //最外层保存时修改数据
  const onSave = useCallback(() => {
    if (isOpen) {
      if (approveTimeoutTime === '') {
        message.error('请输入超时时间')
        return
      }

      if (suitScene?.length === 0) {
        message.error('请选择适用场景')
        return
      }
    }

    if (approveList.some((item) => !item.projectId)) {
      message.error('请选择项目名称')
      return
    }

    if (approveList.some((item) => item.employees?.length === 0 && item.posts?.length === 0)) {
      message.error('请选择审批人')
      return
    }

    const params = {
      approveTimeoutAutoShutdown: isOpen ? 1 : 0,
      approveTimeoutTime: approveTimeoutTime,
      suitScene: suitScene.join(','),
      zeroStockReqAppDisplay: zeroStockReqAppDisplay,
      id: basicSetId,
      approvalList: approveList,
    }
    updataBasic.run(params, () => {
      setIsEdit(false)
      fetchBasicPages()
    })
  }, [
    approveList,
    approveTimeoutTime,
    basicSetId,
    fetchBasicPages,
    isOpen,
    suitScene,
    updataBasic,
    zeroStockReqAppDisplay,
  ])

  return (
    <div className={styles.basicMange}>
      <div className={styles.oparate}>
        {!isEdit && (
          <FuncButton
            code={['edit']}
            onClick={() => {
              setIsEdit(true)
            }}
          />
        )}
        {isEdit && (
          <FuncButton
            code={['save', 'abrogate']}
            render={{
              save: (
                <Button type="primary" onClick={onSave} icon="save" loading={updataBasic.loading}>
                  保存
                </Button>
              ),
              abrogate: (
                <Button type="primary" onClick={onCancel} icon="save">
                  取消
                </Button>
              ),
            }}
          />
        )}
      </div>

      <div className={styles.main}>
        <div className={styles.item}>
          <div className={styles.title}>物料实际库存为0时，对领用申请人</div>
          <div className={styles.content}>
            <Radio.Group
              disabled={!isEdit}
              value={zeroStockReqAppDisplay}
              onChange={(e) => {
                setZeroStockReqAppDisplay(e.target.value)
              }}
            >
              <Radio value={0}>不显示</Radio>
              <Radio value={1}>显示</Radio>
            </Radio.Group>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.title}>审批设置</div>
          <div className={styles.content}>
            超时自动关闭
            <Switch
              autoFocus={true}
              checkedChildren="开"
              unCheckedChildren="关"
              checked={isOpen}
              onChange={(checked) => setIsOpen(checked)}
              disabled={!isEdit}
            />
            {isOpen ? '已启动' : '已关闭'}
            {isOpen && (
              <div className={styles.subItem}>
                <span>超过</span>
                <Input
                  placeholder="请输入"
                  maxLength={6}
                  disabled={!isEdit}
                  style={{ width: 100 }}
                  value={approveTimeoutTime}
                  onChange={(e) => {
                    setApproveTimeoutTime(e.target.value)
                  }}
                />
                <span>小时未处理，待审批单自动关闭</span>
              </div>
            )}
            {isOpen && (
              <div className={styles.subItem}>
                适用场景
                <Select
                  placeholder="请选择"
                  options={scene}
                  disabled={!isEdit}
                  style={{ width: 340 }}
                  mode="multiple"
                  value={suitScene}
                  onChange={(value) => {
                    setSuitScene(value)
                  }}
                />
              </div>
            )}
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.title}>申购审批人设置</div>
          <div className={styles.table}>
            <div className={styles.oparate}>
              {isEdit && (
                <FuncButton
                  code={['add']}
                  onClick={() => {
                    onApproveAdd()
                    setAddId(addId - 1)
                  }}
                />
              )}
            </div>
            <Table
              components={components}
              rowClassName={() => 'editable-row'}
              dataSource={approveList}
              rowKey={(record) => record.projectId || record.id}
              columns={columns}
              pagination={false}
              scroll={{ y: 250 }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default BasicMange
