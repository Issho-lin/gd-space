/*
 * @Author: liuyue
 * @Date: 2023-06-27 11:09:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-06 17:43:33
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, Drawer, Empty, Form, Select, SubTitle, Table } from '@/components'
import { Col, Input, InputNumber, Row, message } from 'antd'
import styles from './add.module.less'
import { useCallback, useEffect, useState } from 'react'
import { useApi, useColumn, useTable } from '@/hooks'
import { APPLY_TYPE_OPTIONS, useInAddColumns } from './const'
import AddMateriel from './addMateriel'
import { useUserStore } from '@store/user'

type PropsType = {
  visible: boolean
  form: any
  onClose: () => void
  onFinish: (v: any) => void
  editData?: any
  confirmLoading?: boolean
}

// const Import = withImport(
//   <Button type="primary" icon="import">
//     导入
//   </Button>,
// )

const AddForm: React.FC<PropsType> = ({ visible, form, onClose, onFinish, editData, confirmLoading }) => {
  const {
    StashCommon: { useUserEmployee },
  } = useApi('Facility')

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    if (visible) {
      fetchProjectOptions()
    }
  }, [fetchProjectOptions, visible])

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
        applicantName: employeeInfo?.employeeName + `(${employeeInfo?.employeeCode})`,
        applicantPhone: employeeInfo?.mobile,
      })
    }
  }, [form, employeeInfo, visible])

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

  const [changeMaterialList, setChangeMaterialList] = useState([])

  useEffect(() => {
    //inventoryMaterials里得inOutBoundQty加起来赋值给物料总数量
    // eslint-disable-next-line @typescript-eslint/no-shadow
    const count = inventoryMaterials.reduce((t, item: any) => {
      return t + Number(item.applyQty ?? 0)
    }, 0)

    const price = inventoryMaterials.reduce((t, item: any) => {
      return t + Number(item.price ?? 0) * Number(item.applyQty ?? 0)
    }, 0)

    const materialList = form.getFieldValue('materialList')
    console.log(materialList)

    const count2 =
      materialList?.reduce((t: number, item: any) => {
        return t + Number(item.applyQty ?? 0)
      }, 0) ?? 0

    const price2 =
      materialList?.reduce((t: number, item: any) => {
        return t + Number(item.price ?? 0) * Number(item.applyQty ?? 0)
      }, 0) ?? 0

    form.setFieldsValue({
      bugTotal: count + count2,
      totalPrice: price + price2,
    })
  }, [form, inventoryMaterials, changeMaterialList])

  const onFormFinish = useCallback(
    (values) => {
      console.log(values)
      if (inventoryMaterials?.length === 0) {
        message.error('请选择物料')
        return
      }
      const hasEmpty = inventoryMaterials.some((item) => {
        return !item.applyQty || !item.price
      })
      if (hasEmpty) {
        message.error('请填写标准物料申请数量和价格')
        return
      }

      onFinish({
        ...values,
        applicant: userId,
        applicantCode: employeeInfo?.employeeCode,
        applicantName: employeeInfo?.employeeName,
        projectName: projectOptions.find((item) => item.value === values.projectId)?.label,
        materialList: [
          ...(values.materialList?.map((item: any) => ({
            ...item,
            type: 1,
          })) ?? []),
          ...(inventoryMaterials?.map((item: any) => ({
            applyQty: item.applyQty,
            brand: item.brand,
            materialClassification: item.materialClassification,
            materialCode: item.materialCode,
            materialId: item.materialId,
            materialName: item.materialName,
            materialSpecs: item.materialSpecs,
            price: item.price,
            unitOfMeas: item.unitOfMeas,
            type: 0,
          })) ?? []),
        ],
      })
    },
    [
      employeeInfo?.employeeCode,
      employeeInfo?.employeeName,
      inventoryMaterials,
      onFinish,
      projectOptions,
      userId,
    ],
  )

  //重置
  useEffect(() => {
    if (!visible) {
      setInventoryMaterials([])
      form.resetFields()
    }
  }, [form, visible])

  return (
    <Drawer
      title={(editData?.id ? '编辑' : '新增') + '申购'}
      visible={visible}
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
                <Form.Item name="applicantName" label="申请人（工号）">
                  <Input disabled />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="projectId"
                  label="所属部门"
                  rules={[{ required: true, message: '请选择所属部门' }]}
                >
                  <Select options={projectOptions} placeholder="请选择所属部门" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="applicantPhone" label="联系方式">
                  <Input disabled />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="bugTotal" label="物料总数量">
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
                  name="type"
                  label="申购类型"
                  rules={[{ required: true, message: '请选择申购类型' }]}
                >
                  <Select placeholder="请选择申购类型" options={APPLY_TYPE_OPTIONS} />
                </Form.Item>
              </Col>

              <Col span={24}>
                <Form.Item name="buyDesc" label="物料用途" rules={[{ required: true }]}>
                  <Input.TextArea rows={4} placeholder="请输入物料用途" maxLength={200} showCount />
                </Form.Item>
              </Col>
            </Row>
          </div>

          <div className={styles.materiel}>
            {/* <div className={styles.title2}>
              
            </div> */}
            <SubTitle style={{ alignItems: 'center', fontSize: 15, marginTop: 20 }}>
              标准物料
              <div className={styles.materielOperation}>
                {/* <Import onDownload={onDownloadTemplate} onImport={onImportMaterial as any} /> */}
                <Button
                  type="primary"
                  onClick={() => {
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

            <Form.List name="materialList" initialValue={[]}>
              {(fields, { add, remove }) => {
                return (
                  <>
                    <Row
                      justify="space-between"
                      align="middle"
                      style={{ marginTop: 20, marginBottom: 10 }}
                    >
                      <SubTitle style={{ fontSize: 15 }}>库外物料</SubTitle>
                      <Button type="primary" onClick={() => add()} style={{ float: 'right' }}>
                        新增
                      </Button>
                    </Row>
                    <Row className={styles.thead}>
                      <Col span={4}>
                        <span className={styles.required}>物料名称</span>
                      </Col>
                      <Col span={4}>
                        <span className={styles.required}>规格</span>
                      </Col>
                      <Col span={4}>
                        <span>单位</span>
                      </Col>
                      <Col span={4}>
                        <span>品牌</span>
                      </Col>
                      <Col span={3}>
                        <span className={styles.required}>申请数量</span>
                      </Col>
                      <Col span={3}>
                        <span className={styles.required}>价格</span>
                      </Col>
                      <Col span={2}>操作</Col>
                    </Row>
                    <Row className={styles.tbody} style={{ width: '100%' }}>
                      {fields.length > 0 ? (
                        fields.map((field) => {
                          return (
                            <Row key={field.key} className={styles.tr}>
                              <Col className={styles.td} span={4}>
                                <Form.Item
                                  name={[field.name, 'materialName']}
                                  wrapperCol={{ span: 24 }}
                                  rules={[{ required: true, message: ' ' }]}
                                >
                                  <Input maxLength={20} />
                                </Form.Item>
                              </Col>
                              <Col className={styles.td} span={4}>
                                <Form.Item
                                  name={[field.name, 'materialSpecs']}
                                  wrapperCol={{ span: 24 }}
                                  rules={[{ required: true, message: ' ' }]}
                                >
                                  <Input maxLength={20} />
                                </Form.Item>
                              </Col>
                              <Col className={styles.td} span={4}>
                                <Form.Item
                                  name={[field.name, 'unitOfMeas']}
                                  wrapperCol={{ span: 24 }}
                                >
                                  <Input maxLength={20} />
                                </Form.Item>
                              </Col>
                              <Col className={styles.td} span={4}>
                                <Form.Item name={[field.name, 'brand']} wrapperCol={{ span: 24 }}>
                                  <Input maxLength={20} />
                                </Form.Item>
                              </Col>
                              <Col className={styles.td} span={3}>
                                <Form.Item
                                  name={[field.name, 'applyQty']}
                                  wrapperCol={{ span: 24 }}
                                  rules={[{ required: true, message: ' ' }]}
                                >
                                  <InputNumber
                                    maxLength={4}
                                    min={1}
                                    style={{ width: '100%' }}
                                    onChange={() => setChangeMaterialList([])}
                                  />
                                </Form.Item>
                              </Col>
                              <Col className={styles.td} span={3}>
                                <Form.Item
                                  name={[field.name, 'price']}
                                  wrapperCol={{ span: 24 }}
                                  rules={[{ required: true, message: ' ' }]}
                                >
                                  <InputNumber
                                    maxLength={4}
                                    min={1}
                                    style={{ width: '100%' }}
                                    onChange={() => setChangeMaterialList([])}
                                  />
                                </Form.Item>
                              </Col>
                              <Col className={styles.td} span={2}>
                                <a onClick={() => remove(field.name)}>删除</a>
                              </Col>
                            </Row>
                          )
                        })
                      ) : (
                        <Empty style={{ padding: 30 }} />
                      )}
                    </Row>
                  </>
                )
              }}
            </Form.List>
          </div>
        </div>
      </Form>

      <AddMateriel
        visible={materielVisible}
        onClose={onMaterielCancel}
        onFinish={onMaterielFinish}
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
