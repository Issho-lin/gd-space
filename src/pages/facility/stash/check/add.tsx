/*
 * @Author: liuyue
 * @Date: 2023-06-27 11:09:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-21 09:37:23
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, Drawer, Form, Select, Table } from '@/components'
import { Col, DatePicker, Input, Row, message } from 'antd'
import styles from './add.module.less'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useApi, useColumn, useTable } from '@/hooks'
import { useColumns } from './const'
import withImport from '@/hoc/withImport'
import AddMateriel from './addMateriel'
import PersonSelect from '../../components/PersonSelect'
import { arrUnique } from '@/utils/array'

type PropsType = {
  visible: boolean
  form: any
  onClose: () => void
  onFinish: (v: any) => void
  editData?: any
  confirmLoading?: boolean
}

const Import = withImport(
  <Button type="primary" icon="import">
    导入
  </Button>,
)

const AddForm: React.FC<PropsType> = ({
  visible,
  form,
  onClose,
  onFinish,
  editData,
  confirmLoading,
}) => {
  const addColumns = useColumns({})

  //盘点类型
  const [checkType, setCheckType] = useState(1)

  //仓库
  const {
    StashCheck: { useInventoryPlanApi },
  } = useApi('Facility')
  const {
    storehouseOptions,
    fetchStorehouseOptions,
    downloadInventoryMaterialTemplate,
    importInventoryMaterial,
  } = useInventoryPlanApi()

  useEffect(() => {
    fetchStorehouseOptions()
  }, [fetchStorehouseOptions])

  //盘点人
  const [showCheckedPerson, setShowCheckedPerson] = useState(false)
  const [checkedPersonList, setCheckedPersonList] = useState<any[]>([])
  const checkedPersonName = useMemo(() => {
    return checkedPersonList
      .filter((item) => item)
      .map((item: { name: any }) => {
        return item.name
      })
      ?.join(',')
  }, [checkedPersonList])

  const onCheckedPersonSelect = (value: any) => {
    console.log(value)
    setCheckedPersonList(value)
    setShowCheckedPerson(false)
  }

  useEffect(() => {
    form.setFieldsValue({
      checkedPerson: checkedPersonName,
      checkedPersonList: checkedPersonList,
    })
  }, [checkedPersonList, checkedPersonName, form])

  //协助人
  const [showAssistPerson, setShowAssistPerson] = useState(false)
  const [assistPersonList, setAssistPersonList] = useState<any[]>([])
  const assistPersonName = useMemo(() => {
    return assistPersonList
      .filter((item) => item)
      .map((item: { name: any }) => {
        return item.name
      })
      ?.join(',')
  }, [assistPersonList])

  const onAssistPersonSelect = (value: any) => {
    console.log(value)
    setAssistPersonList(value)
    setShowAssistPerson(false)
  }

  useEffect(() => {
    form.setFieldsValue({
      assistPerson: assistPersonName,
      assistPersonList: assistPersonList,
    })
  }, [assistPersonList, assistPersonName, form])

  //审批人
  const [showApprovePerson, setShowApprovePerson] = useState(false)
  const [approvePersonList, setApprovePersonList] = useState<any[]>([])
  const approvePersonName = useMemo(() => {
    return approvePersonList
      .filter((item) => item)
      .map((item: { name: any }) => {
        return item.name
      })
      ?.join(',')
  }, [approvePersonList])

  const onApprovePersonSelect = (value: any) => {
    console.log(value)
    setApprovePersonList(value)
    setShowApprovePerson(false)
  }

  useEffect(() => {
    form.setFieldsValue({
      approvePerson: approvePersonName,
      approvePersonList: approvePersonList,
    })
  }, [approvePersonList, approvePersonName, form])

  //盘点物料
  const [storehouseId, setStorehouseId] = useState<any>(undefined)
  const [inventoryMaterials, setInventoryMaterials] = useState<any[]>([])
  const [selectedKeys, setSelectedKeys] = useState<any[]>([])

  const [materielVisible, setMaterielVisible] = useState(false)
  const { pageNum, pageSize, setPage } = useTable()

  const handleAction = useCallback(
    (type: string, record: any) => {
      if (type === 'delete') {
        console.log(record)
        const newInventoryMaterials = inventoryMaterials.filter(
          (item) => item.materialId !== record.materialId,
        )
        setInventoryMaterials(newInventoryMaterials)
        return
      }
    },
    [inventoryMaterials],
  )

  const [columns] = useColumn({
    _columns: addColumns,
    actions: ['delete'],
    fixed: 'right',
    onClick: handleAction,
    width: 100,
  })

  const onMaterielCancel = useCallback(() => {
    setMaterielVisible(false)
  }, [])

  useEffect(() => {
    setSelectedKeys(inventoryMaterials?.map((item: any) => item.materialId))
  }, [inventoryMaterials])

  const onMaterielFinish = useCallback((key, row) => {
    console.log(key, row)
    // setInventoryMaterials(row)
    setMaterielVisible(false)
    setInventoryMaterials(row)
  }, [])

  const onFormFinish = useCallback(
    (values) => {
      console.log(values)

      if (checkType === 2 && inventoryMaterials.length === 0) {
        message.error('请选择盘点物料')
        return
      }

      //盘点人
      const checkedByEmployees = checkedPersonList
        .filter((item) => item?.type === 'employee')
        .map((item) => ({
          employeeId: item.id,
          employeeName: item.name,
        }))

      const checkedByPosts = checkedPersonList
        .filter((item) => item?.type === 'role')
        .map((item) => ({
          roleId: item.id,
          roleName: item.name,
        }))

      //协助人
      const assistEmployees = assistPersonList
        .filter((item) => item?.type === 'employee')
        .map((item) => ({
          employeeId: item.id,
          employeeName: item.name,
        }))

      const assistPosts = assistPersonList
        .filter((item) => item?.type === 'role')
        .map((item) => ({
          roleId: item.id,
          roleName: item.name,
        }))

      //审批人
      const approveEmployees = approvePersonList
        .filter((item) => item?.type === 'employee')
        .map((item) => ({
          employeeId: item.id,
          employeeName: item.name,
        }))

      const approvePosts = approvePersonList
        .filter((item) => item?.type === 'role')
        .map((item) => ({
          roleId: item.id,
          roleName: item.name,
        }))

      const params = {
        ...values,
        storehouseName: storehouseOptions.find((item: any) => item.id === values.storehouseId)
          ?.storehouseName,
        startDate: values.startDate.format('YYYY-MM-DD'),
        endDate: values.endDate.format('YYYY-MM-DD'),
        checkedByEmployees: checkedByEmployees,
        checkedByPosts: checkedByPosts,
        checkedPerson: undefined,

        assistEmployees: assistEmployees,
        assistPosts: assistPosts,
        assistPerson: undefined,

        approveEmployees: approveEmployees,
        approvePosts: approvePosts,
        approvePerson: undefined,

        inventoryMaterials: inventoryMaterials,
        id: editData?.id,
      }

      onFinish(params)
    },
    [
      approvePersonList,
      assistPersonList,
      checkType,
      checkedPersonList,
      editData?.id,
      inventoryMaterials,
      onFinish,
      storehouseOptions,
    ],
  )

  //回显人员
  useEffect(() => {
    if (visible) {
      if (editData) {
        //盘点人
        const checkedAry: any[] = []
        const checkedByEmployees = editData?.checkedByEmployees
        const checkedByPosts = editData?.checkedByPosts

        if (checkedByEmployees?.length) {
          checkedAry.push(
            checkedByEmployees.map((item: any) => ({
              id: item.employeeId,
              name: item.employeeName,
              type: 'employee',
              key: `employee_${item.employeeId}`,
            })),
          )
        }
        if (checkedByPosts?.length) {
          checkedAry.push(
            checkedByPosts.map((item: any) => ({
              id: item.roleId,
              name: item.roleName,
              type: 'role',
              key: `role_${item.roleId}`,
            })),
          )
        }
        setCheckedPersonList(checkedAry.flat())

        //协助人
        const assistAry: any[] = []
        const assistEmployees = editData?.assistEmployees
        const assistPosts = editData?.assistPosts

        if (assistEmployees?.length) {
          assistAry.push(
            assistEmployees.map((item: any) => ({
              id: item.employeeId,
              name: item.employeeName,
              type: 'employee',
              key: `employee_${item.employeeId}`,
            })),
          )
        }
        if (assistPosts?.length) {
          assistAry.push(
            assistPosts.map((item: any) => ({
              id: item.roleId,
              name: item.roleName,
              type: 'role',
              key: `role_${item.roleId}`,
            })),
          )
        }
        setAssistPersonList(assistAry.flat())

        //审批人
        const approveAry: any[] = []
        const approveEmployeess = editData?.approveEmployees
        const approvePosts = editData?.approvePosts

        if (!approveEmployeess?.length) {
          approveAry.push(
            approveEmployeess?.map((item: any) => ({
              id: item.employeeId,
              name: item.employeeName,
              type: 'employee',
              key: `employee_${item.employeeId}`,
            })),
          )
        }
        if (approvePosts?.length) {
          approveAry.push(
            approvePosts.map((item: any) => ({
              id: item.roleId,
              name: item.roleName,
              type: 'role',
              key: `role_${item.roleId}`,
            })),
          )
        }
        setApprovePersonList(approveAry.flat())

        //盘点物料
        setInventoryMaterials(editData?.inventoryMaterial)
        setCheckType(editData?.inventoryType)
        setStorehouseId(editData?.storehouseId)
      }
    } else {
      setStorehouseId(undefined)
      setCheckType(1)
      setInventoryMaterials([])

      setCheckedPersonList([])
    }
  }, [editData, visible])

  // 点击导入
  const onImportClick = useCallback(() => {
    if (!storehouseId) {
      message.info('请先选择盘点仓库')
      return true
    }
  }, [storehouseId])

  // 下载导入模板
  const onDownloadTemplate = useCallback(() => {
    downloadInventoryMaterialTemplate()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // 导入物料
  const onImportMaterial = useCallback(
    (file: File, onSuccess?: VoidFunction) => {
      importInventoryMaterial(
        {
          storehouseId,
          file,
        },
        (data) => {
          console.log(data)
          setInventoryMaterials((pre) => arrUnique([...pre, ...data], 'materialId'))
          onSuccess?.()
        },
      )
    },
    [importInventoryMaterial, storehouseId],
  )
  return (
    <Drawer
      title={editData?.id ? '编辑' : '新增'}
      open={visible}
      onClose={onClose}
      width={960}
      className={styles.checkAdd}
    >
      <Form
        form={form}
        onFinish={onFormFinish}
        layoutMode="vertical"
        layout={{ labelCol: { span: 24 }, wrapperCol: { span: 24 } }}
      >
        <div className={styles.content}>
          <div className={styles.title}>基础信息</div>
          <div className={styles.basic}>
            <Row>
              <Col span={8}>
                <Form.Item
                  name="storehouseId"
                  label="盘点仓库"
                  rules={[{ required: true, message: '请选择盘点仓库' }]}
                >
                  <Select
                    placeholder="请选择仓库"
                    value={storehouseId}
                    onChange={(v) => {
                      setStorehouseId(v)
                      setInventoryMaterials([])
                    }}
                  >
                    {storehouseOptions.map((item: any) => (
                      <Select.Option key={item?.id} value={item?.id}>
                        {item?.storehouseName}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="inventoryType"
                  label="盘点类型"
                  rules={[{ required: true, message: '请选择盘点类型' }]}
                >
                  <Select
                    placeholder="请选择盘点类型"
                    options={[
                      { label: '全部盘点', value: 1 },
                      { label: '部分盘点', value: 2 },
                    ]}
                    onChange={(v) => {
                      setCheckType(v)
                      setInventoryMaterials([])
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="planName" label="计划名称" rules={[{ required: true }]}>
                  <Input placeholder="请输入计划名称" maxLength={30} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="startDate"
                  label="开始日期"
                  rules={[{ required: true, message: '请选择开始日期' }]}
                >
                  <DatePicker placeholder="选择开始日期" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="endDate"
                  label="结束日期"
                  rules={[{ required: true, message: '请选择结束日期' }]}
                >
                  <DatePicker placeholder="选择结束日期" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="checkedPerson"
                  label="盘点人"
                  rules={[{ required: true, message: '请选择盘点人' }]}
                >
                  <Input
                    placeholder="请选择盘点人"
                    maxLength={30}
                    onClick={() => setShowCheckedPerson(true)}
                    readOnly
                  />
                </Form.Item>
                {showCheckedPerson && (
                  <PersonSelect
                    visible={showCheckedPerson}
                    onCancel={() => setShowCheckedPerson(false)}
                    onSubmit={onCheckedPersonSelect}
                    selectedList={checkedPersonList}
                  />
                )}
              </Col>
              <Col span={8}>
                <Form.Item name="assistPerson" label="协助人" rules={[{ required: false }]}>
                  <Input
                    placeholder="请选择协助人"
                    maxLength={30}
                    onClick={() => setShowAssistPerson(true)}
                    readOnly
                  />
                </Form.Item>
                {showAssistPerson && (
                  <PersonSelect
                    visible={showAssistPerson}
                    onCancel={() => setShowAssistPerson(false)}
                    onSubmit={onAssistPersonSelect}
                    selectedList={assistPersonList}
                  />
                )}
              </Col>
              <Col span={8}>
                <Form.Item
                  name="approvePerson"
                  label="审批人"
                  rules={[{ required: true, message: '请选择审批人' }]}
                >
                  <Input
                    placeholder="请选择审批人"
                    maxLength={30}
                    onClick={() => setShowApprovePerson(true)}
                    readOnly
                  />
                </Form.Item>
                {showApprovePerson && (
                  <PersonSelect
                    visible={showApprovePerson}
                    onCancel={() => setShowApprovePerson(false)}
                    onSubmit={onApprovePersonSelect}
                    selectedList={approvePersonList}
                  />
                )}
              </Col>
              <Col span={24}>
                <Form.Item name="remark" label="备注" rules={[{ required: true }]}>
                  <Input.TextArea rows={4} placeholder="请输入备注" maxLength={200} showCount />
                </Form.Item>
              </Col>
            </Row>
          </div>

          {checkType === 2 && (
            <div className={styles.materiel}>
              <div className={styles.title}>物料信息</div>
              <div className={styles.materielOperation}>
                <Import
                  onClick={onImportClick}
                  onDownload={onDownloadTemplate}
                  onImport={onImportMaterial as any}
                />
                <Button
                  type="primary"
                  onClick={() => {
                    if (!storehouseId) {
                      message.error('请选择盘点仓库')
                      return
                    }
                    setMaterielVisible(true)
                  }}
                >
                  选择物料
                </Button>
              </div>
              <Table
                columns={columns}
                dataSource={inventoryMaterials}
                rowKey="materialId"
                current={pageNum}
                pageSize={pageSize}
                onPageChange={setPage}
                total={inventoryMaterials?.length}
              />
            </div>
          )}
        </div>
      </Form>

      <AddMateriel
        visible={materielVisible}
        onClose={onMaterielCancel}
        onFinish={onMaterielFinish}
        storehouseId={storehouseId}
        selectedKeys={selectedKeys}
      />

      <div className={styles.operation}>
        <Button
          type="primary"
          onClick={() => {
            form.submit()
          }}
          loading={confirmLoading}
        >
          确认
        </Button>
        <Button onClick={onClose}>取消</Button>
      </div>
    </Drawer>
  )
}
export default AddForm
