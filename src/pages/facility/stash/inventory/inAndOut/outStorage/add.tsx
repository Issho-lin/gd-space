/*
 * @Author: liuyue
 * @Date: 2023-06-27 11:09:33
 * @LastEditors: linqibin
 * @LastEditTime: 2023-10-25 10:04:00
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, Drawer, Form, Select, Table } from '@/components'
import { Col, Input, Row, message } from 'antd'
import styles from './add.module.less'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useApi, useColumn, useTable } from '@/hooks'
import { useInAddColumns } from './const'
import AddMateriel from './addMateriel'
// import { useModel } from 'umi'
import PersonOnlySelect from '@/pages/facility/components/PersonOnlySelect'
import { useUserStore } from '@store/user'

type PropsType = {
  visible: boolean
  form: any
  onClose: () => void
  onFinish: (v: any) => void
  editData?: any
  confirmLoading?: boolean
}

const AddForm: React.FC<PropsType> = ({ visible, form, onClose, onFinish, editData, confirmLoading }) => {
  const {
    StashInAndOut: { useInOutBoundApi },
  } = useApi('Facility')
  const {
    storehouseOptions,
    fetchStorehouseOptions,
    InOutBoundDetail,
    fetchInOutBoundDetailPages,
  } = useInOutBoundApi()

  //出库类型
  const { useFetchConstantsApi } = useApi('Common')
  const { fetchConstants, constants } = useFetchConstantsApi()

  useEffect(() => {
    if (visible) {
      fetchConstants({
        constantsType: 'storehouse.outboundtype',
      })
    }
  }, [fetchConstants, visible])

  const inboundtypeOp = useMemo(() => {
    return constants.map((item) => {
      return {
        label: item.name,
        value: item.code,
      }
    })
  }, [constants])

  //申请人
  const userInfo = useUserStore(state => state.userInfo)

  useEffect(() => {
    if (visible) {
      form.setFieldsValue({
        realName: userInfo?.realName + `(${userInfo?.userId})`,
      })
    }
  }, [form, userInfo, visible])

  //采购人
  const [showEmployeePerson, setShowEmployeePerson] = useState(false)
  const [employeePersonList, setEmployeePersonList] = useState<any[]>([])

  const employeeName = useMemo(() => {
    if (!employeePersonList) return undefined
    return employeePersonList
      ?.map((item: any) => {
        return item.name + `(${item.id})`
      })
      ?.join(',')
  }, [employeePersonList])

  const onEmployeePersonSelect = (value: any) => {
    console.log(value)
    setEmployeePersonList(value)
    setShowEmployeePerson(false)
  }

  useEffect(() => {
    form.setFieldsValue({
      employee: employeeName,
      employeePersonList: employeePersonList,
      orgName: employeePersonList?.[0]?.orgName,
      mobile: employeePersonList?.[0]?.mobile,
    })
  }, [employeeName, employeePersonList, form])

  //仓库
  const [storehouseId, setStorehouseId] = useState<number>()

  useEffect(() => {
    if (visible) {
      fetchStorehouseOptions()
    }
  }, [fetchStorehouseOptions, visible])

  useEffect(() => {
    if (visible && storehouseId) {
      form.setFieldsValue({
        mgrInfo:
          storehouseOptions?.find((item: { id: any }) => item.id === storehouseId)
            ?.storehouseTypeName +
          '/' +
          storehouseOptions?.find((item: { id: any }) => item.id === storehouseId)?.mgrTypeName,
      })
    }
  }, [form, storehouseId, storehouseOptions, visible])

  //物料
  const [inventoryMaterials, setInventoryMaterials] = useState<any[]>([])
  const [selectedKeys, setSelectedKeys] = useState<any[]>([])
  const { pageNum, pageSize, setPage } = useTable()

  const [materielVisible, setMaterielVisible] = useState(false)

  const onMaterielCancel = useCallback(() => {
    setMaterielVisible(false)
  }, [])

  useEffect(() => {
    setSelectedKeys(inventoryMaterials?.map((item: any) => item.materialId))
  }, [inventoryMaterials])

  const onMaterielFinish = useCallback((key, row) => {
    console.log(key, row)
    setInventoryMaterials((pre) => {
      //如果row里面有已经存在的物料，就不添加;
      const newInventoryMaterials = row.filter((item: any) => {
        if (pre.some((p) => p.materialId === item.materialId)) {
          return false
        }
        return true
      })

      //不在key里面得删除
      const filterInventoryMaterials = pre.filter((item: any) => {
        return key.includes(item.materialId)
      })
      return [...filterInventoryMaterials, ...newInventoryMaterials]
    })

    setMaterielVisible(false)
  }, [])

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

  const inventoryNumChange = useCallback((e: any, record: any, key) => {
    setInventoryMaterials((p: any) => {
      return p.map((item: any) => {
        if (item.materialId === record.materialId) {
          return {
            ...item,
            [key]: e,
          }
        }
        return item
      })
    })
  }, [])

  const addColumns = useInAddColumns(inventoryNumChange)

  const [columns] = useColumn({
    _columns: addColumns,
    actions: ['delete'],
    fixed: 'right',
    onClick: handleAction,
    width: 80,
  })

  useEffect(() => {
    //inventoryMaterials里得inOutBoundQty加起来赋值给物料总数量
    const total = inventoryMaterials.reduce((t, item: any) => {
      return Number(t) + Number(item.inOutBoundQty || 0)
    }, 0)
    form.setFieldsValue({
      materialTotal: total,
    })
  }, [form, inventoryMaterials])

  const [inOutBoundStatus, setInOutBoundStatus] = useState(0)

  const onFormFinish = useCallback(
    (values) => {
      console.log(values)
      if (inventoryMaterials?.length === 0) {
        message.error('请选择物料')
        return
      }
      const hasEmpty = inventoryMaterials.some((item) => {
        return !item.inOutBoundQty
      })
      if (hasEmpty) {
        message.error('请填写申请数量')
        return
      }

      const params = {
        ...values,
        inOutBoundTypeName: inboundtypeOp?.find(
          (item) => parseInt(item.value, 10) === parseInt(values.inOutBoundType, 10),
        )?.label,
        storehouseCode: storehouseOptions?.find(
          (item: { id: any }) => item.id === values.storehouseId,
        )?.storehouseCode,
        realName: undefined,
        mgrInfo: undefined,
        employee: undefined,
        orgName: undefined,
        mobile: undefined,
        operationType: 2, //出库
        inOutBoundStatus: inOutBoundStatus,
        materialAmount: 0,
      }

      //编辑
      if (editData?.id) {
        params.id = editData?.id
      }

      params.materialList = inventoryMaterials?.map((item) => {
        return {
          dueTime: item.dueTime,
          inOutBoundQty: item.inOutBoundQty,
          materialCode: item.materialCode,
          materialId: item.materialId,
          storeLocation: item.storeLocation,
          inOutBoundAmount: 0,
        }
      })

      params.employeeId = employeePersonList?.[0]?.id
      params.employeeName = employeePersonList?.[0]?.name
      params.employeeCode = employeePersonList?.[0]?.code

      onFinish(params)
    },
    [
      editData?.id,
      employeePersonList,
      inOutBoundStatus,
      inboundtypeOp,
      inventoryMaterials,
      onFinish,
      storehouseOptions,
    ],
  )

  useEffect(() => {
    if (visible && editData?.id) {
      //编辑回显
      fetchInOutBoundDetailPages({ id: editData?.id })
    }
  }, [editData?.id, fetchInOutBoundDetailPages, visible])

  useEffect(() => {
    if (visible && InOutBoundDetail && editData?.id) {
      setInventoryMaterials(InOutBoundDetail?.materialList || [])
      console.log(editData, InOutBoundDetail)
      form.setFieldsValue({
        ...editData,
        ...InOutBoundDetail,
        inOutBoundType: `${InOutBoundDetail.inOutBoundType}`,
      })

      setStorehouseId(InOutBoundDetail?.storehouseId)

      //人员
      setEmployeePersonList([
        {
          key: InOutBoundDetail?.employeeId,
          id: InOutBoundDetail?.employeeId,
          name: InOutBoundDetail?.employeeName,
          code: InOutBoundDetail?.employeeCode,
          orgName: InOutBoundDetail?.orgName,
          mobile: InOutBoundDetail?.mobile,
        },
      ])
    }
  }, [InOutBoundDetail, editData, editData?.id, form, visible])

  //回显
  useEffect(() => {
    if (!visible) {
      setStorehouseId(undefined)
      setInventoryMaterials([])

      setEmployeePersonList([])
    }
  }, [visible])

  return (
    <Drawer
      title={editData?.id ? '编辑' : '新增'}
      open={visible}
      onClose={onClose}
      width={1000}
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
                  name="realName"
                  label="制单人(工号)"
                  rules={[{ required: true, message: '请选择申请人' }]}
                >
                  <Input placeholder="请输入申请人(工号)" maxLength={30} disabled />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="materialTotal" label="物料总数量" rules={[{ required: true }]}>
                  <Input placeholder="请输入物料总数量" maxLength={30} disabled />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="inOutBoundType"
                  label="出库类型"
                  rules={[{ required: true, message: '请选择入库类型' }]}
                >
                  <Select placeholder="请选择入库类型" options={inboundtypeOp} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="employee"
                  label="申请人（工号）"
                  rules={[{ required: true, message: '请选择采购人' }]}
                >
                  <Input
                    placeholder="请选择采购人"
                    maxLength={30}
                    onClick={() => setShowEmployeePerson(true)}
                    readOnly
                  />
                </Form.Item>
                {showEmployeePerson && (
                  <PersonOnlySelect
                    visible={showEmployeePerson}
                    onCancel={() => setShowEmployeePerson(false)}
                    onSubmit={onEmployeePersonSelect}
                    selectedList={employeePersonList}
                  />
                )}
              </Col>
              <Col span={8}>
                <Form.Item name="orgName" label="所属部门" rules={[{ required: false }]}>
                  <Select placeholder="请选择仓库类型/管理类型" options={[]} disabled />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="mobile" label="联系方式" rules={[{ required: false }]}>
                  <Select placeholder="请选择仓库类型/管理类型" options={[]} disabled />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="storehouseId"
                  label="出库仓库"
                  rules={[{ required: true, message: '请选择入库仓库' }]}
                >
                  <Select
                    placeholder="请选择仓库"
                    value={storehouseId}
                    onChange={(v) => {
                      setStorehouseId(v)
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
                <Form.Item name="mgrInfo" label="仓库类型/管理类型" rules={[{ required: false }]}>
                  <Select placeholder="请选择仓库类型/管理类型" options={[]} disabled />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item name="remark" label="备注" rules={[{ required: false }]}>
                  <Input.TextArea rows={4} placeholder="请输入备注" maxLength={200} showCount />
                </Form.Item>
              </Col>
            </Row>
          </div>

          <div className={styles.materiel}>
            <div className={styles.title}>物料信息</div>
            <div className={styles.materielOperation}>
              <Button
                type="primary"
                onClick={() => {
                  if (!storehouseId) {
                    message.error('请选择仓库')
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
            setInOutBoundStatus(1) //待审核
            form.submit()
          }}
          loading={inOutBoundStatus === 1 && confirmLoading}
        >
          提交
        </Button>
        <Button
          type="primary"
          onClick={() => {
            setInOutBoundStatus(0) //草稿
            form.submit()
          }}
          loading={inOutBoundStatus === 0 && confirmLoading}
        >
          暂存
        </Button>
        <Button onClick={onClose}>取消</Button>
      </div>
    </Drawer>
  )
}
export default AddForm
