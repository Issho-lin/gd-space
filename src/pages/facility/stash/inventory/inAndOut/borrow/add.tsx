/*
 * @Author: liuyue
 * @Date: 2023-06-27 11:09:33
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-17 10:50:19
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, Drawer, Form, Select, SubTitle, Table } from '@/components'
import { Col, Input, Row, message, DatePicker } from 'antd'
import styles from './add.module.less'
import { useCallback, useEffect, useState } from 'react'
import { useApi, useColumn, useTable } from '@/hooks'
import { useInAddColumns } from './const'
import AddMateriel from './addMateriel'
import PersonOnlySelect from '@/pages/facility/components/PersonOnlySelect'
import dayjs from 'dayjs'
import { useUserStore } from '@store/user'

type PropsType = {
  visible: boolean
  form: any
  onClose: () => void
  onFinish: (v: any) => void
  confirmLoading?: boolean
}

// const Import = withImport(
//   <Button type="primary" icon="import">
//     导入
//   </Button>,
// )

const AddForm: React.FC<PropsType> = ({ visible, form, onClose, onFinish, confirmLoading }) => {
  const {
    StashManage: { useStashListByProject },
    StashCommon: { useUserEmployee },
  } = useApi('Facility')

  const { stashList, fetchStashListByProject } = useStashListByProject()

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    if (visible) {
      fetchProjectOptions()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible])
  //申请人
  // const { userId } = useAuth()
  const userId = useUserStore(state => state.userId)
  const { getOneByUserId, employeeInfo } = useUserEmployee()

  useEffect(() => {
    if (userId) {
      getOneByUserId(userId)
    }
  }, [getOneByUserId, userId])

  useEffect(() => {
    if (visible) {
      form.setFieldsValue({
        creatorName: employeeInfo?.employeeName + `(${employeeInfo?.employeeCode})`,
      })
    }
  }, [form, employeeInfo, visible])

  //采购人
  const [showEmployeePerson, setShowEmployeePerson] = useState(false)
  const [employeePersonList, setEmployeePersonList] = useState<any[]>([])

  const onEmployeePersonSelect = (value: any) => {
    setEmployeePersonList(value)
    setShowEmployeePerson(false)
    form.setFieldsValue({
      applyerName: value?.length > 0 ? `${value[0].name}(${value[0].code})` : undefined,
      contactInformation: value?.length > 0 ? value[0].mobile : undefined,
    })
  }

  //仓库
  const [storehouseId, setStorehouseId] = useState<number>()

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
    const materialTotal = inventoryMaterials.reduce((t, item: any) => {
      return t + Number(item.applyQty ?? 0)
    }, 0)

    const totalPrice = inventoryMaterials.reduce((t, item: any) => {
      return t + Number(item.stockAmount || 0) * Number(item.applyQty ?? 0)
    }, 0)

    form.setFieldsValue({
      materialTotal,
      totalPrice,
    })
  }, [form, inventoryMaterials])

  const onFormFinish = useCallback(
    (values) => {
      console.log(values)
      if (inventoryMaterials?.length === 0) {
        message.error('请选择物料')
        return
      }
      const hasEmpty = inventoryMaterials.some((item) => {
        return !item.applyQty
      })
      if (hasEmpty) {
        message.error('请填写申请数量')
        return
      }

      const params = {
        ...values,
        storehouseCode: stashList?.find((item: { id: any }) => item.id === values.storehouseId)
          ?.storehouseCode,
        storehouseName: stashList?.find((item: { id: any }) => item.id === values.storehouseId)
          ?.storehouseName,
        projectName: projectOptions.find((item) => item.value === values.projectId)?.label,
        applyerName: employeePersonList?.[0]?.name,
        applyerCode: employeePersonList?.[0]?.code,
        applyer: employeePersonList?.[0]?.id,
        recordStatus: 1,
        expectedReturnDate: dayjs(values.expectedReturnDate).format('YYYY-MM-DD'),
      }

      params.borrowMaterials = inventoryMaterials?.map((item) => {
        return {
          id: item.id,
          materialId: item.materialId,
          materialCode: item.materialCode,
          materialClassificationName: item.classificationName,
          materialName: item.materialName,
          unitOfMeas: item.unitOfMeas,
          unitOfMeasName: item.unitName,
          brand: item.brand,
          storeLocation: item.storeLocation,
          stockQty: item.stockQty,
          applyQty: item.applyQty,
          materialSpecs: item.materialSpecs,
        }
      })

      onFinish(params)
    },
    [employeePersonList, inventoryMaterials, onFinish, projectOptions, stashList],
  )

  //重置
  useEffect(() => {
    if (!visible) {
      setStorehouseId(undefined)
      setInventoryMaterials([])
      setEmployeePersonList([])
      form.resetFields()
    }
  }, [visible, form])

  const onChangeProject = (v: number) => {
    form.setFieldsValue({ storehouseId: undefined })
    setStorehouseId(undefined)
    fetchStashListByProject({ projectId: v })
  }

  return (
    <Drawer
      title="新增物品借用"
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
                <Form.Item name="creatorName" label="制单人">
                  <Input disabled />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="materialTotal" label="物料总数量">
                  <Input disabled />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="totalPrice" label="物料总金额">
                  <Input disabled />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="applyerName"
                  label="申请人(工号)"
                  rules={[{ required: true, message: '请选择申请人' }]}
                >
                  <Input
                    placeholder="请选择申请人"
                    maxLength={30}
                    onClick={() => setShowEmployeePerson(true)}
                    readOnly
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="projectId"
                  label="所属部门"
                  rules={[{ required: true, message: '请选择所属部门' }]}
                >
                  <Select
                    options={projectOptions}
                    onChange={onChangeProject}
                    placeholder="请选择所属部门"
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="contactInformation" label="联系方式">
                  <Input disabled />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="storehouseId"
                  label="申请仓库"
                  rules={[{ required: true, message: '请选择入库仓库' }]}
                >
                  <Select
                    placeholder="请选择仓库"
                    value={storehouseId}
                    onChange={(v) => {
                      setStorehouseId(v)
                      setInventoryMaterials([])
                    }}
                  >
                    {stashList.map((item: any) => (
                      <Select.Option key={item?.id} value={item?.id}>
                        {item?.storehouseName}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="expectedReturnDate"
                  label="预计归还日期"
                  rules={[{ required: true }]}
                >
                  <DatePicker style={{ width: '100%' }} />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item name="remark" label="借用原因" rules={[{ required: true }]}>
                  <Input.TextArea rows={4} placeholder="请输入借用原因" maxLength={200} showCount />
                </Form.Item>
              </Col>
            </Row>
          </div>

          <div className={styles.materiel}>
            {/* <div className={styles.title2}>

            </div> */}
            <SubTitle style={{ alignItems: 'center', fontSize: 15, marginTop: 20 }}>
              物料信息
              <div className={styles.materielOperation}>
                <Button
                  type="primary"
                  onClick={() => {
                    if (!storehouseId) {
                      message.error('请先选择仓库')
                      return
                    }
                    setMaterielVisible(true)
                  }}
                >
                  选择物料
                </Button>
              </div>
            </SubTitle>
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

      <PersonOnlySelect
        forceRender={false}
        visible={showEmployeePerson}
        onCancel={() => setShowEmployeePerson(false)}
        onSubmit={onEmployeePersonSelect}
        selectedList={employeePersonList}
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
