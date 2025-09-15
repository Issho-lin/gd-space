/*
 * @Author: liuyue
 * @Date: 2023-06-27 11:09:33
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-23 10:44:14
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
import dayjs from 'dayjs'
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
    StashCommon: { useUserEmployee },
    StashManage: { useStashListByProject },
  } = useApi('Facility')

  const { stashList, fetchStashListByProject } = useStashListByProject()
  //仓库
  const [storehouseId, setStorehouseId] = useState<number>()

  const [inventoryMaterials, setInventoryMaterials] = useState<any[]>([])

  const onChangeProject = (v: number) => {
    form.setFieldsValue({ storehouseId: undefined })
    setStorehouseId(undefined)
    fetchStashListByProject({ projectId: v })
    setInventoryMaterials([])
  }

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
      })
    }
  }, [form, employeeInfo, visible])

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    if (visible) {
      fetchProjectOptions()
    }
  }, [fetchProjectOptions, visible])

  //物料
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
    const total = inventoryMaterials.reduce((t, item: any) => {
      return t + Number(item.applyAllocationQty ?? 0)
    }, 0)
    const amount = inventoryMaterials.reduce((t, item: any) => {
      return t + Number(item.applyAllocationQty ?? 0) * Number(item.stockAmount ?? 0)
    }, 0)

    form.setFieldsValue({
      materialTotal: total,
      amount,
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
        return !item.applyAllocationQty
      })
      if (hasEmpty) {
        message.error('请填写申请调拨数量')
        return
      }

      const params = {
        ...values,
        allocationDate: dayjs(values.allocationDate).format('YYYY-MM-DD'),
        projectName: projectOptions?.find((item) => item.value === values.projectId)?.label,
        amount: undefined,
        materialList: inventoryMaterials.map((item) => ({
          allocationAmount: item.stockAmount,
          allocationQty: item.applyAllocationQty,
          applyAllocationQty: item.applyAllocationQty,
          materialCode: item.materialCode,
          materialId: item.materialId,
        })),
      }
      onFinish(params)
    },
    [inventoryMaterials, onFinish, projectOptions],
  )

  //重置
  useEffect(() => {
    if (!visible) {
      setStorehouseId(undefined)
      setInventoryMaterials([])
      form.resetFields()
    }
  }, [form, visible])

  return (
    <Drawer
      title={editData?.id ? '编辑' : '新增' + '调拨'}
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
                <Form.Item name="applicantName" label="制单人（工号）">
                  <Input disabled />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="materialTotal" label="物料总数量">
                  <Input disabled />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="amount" label="物料总金额">
                  <Input disabled />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="projectId"
                  label="所属项目"
                  rules={[{ required: true, message: '请选择所属项目' }]}
                >
                  <Select
                    options={projectOptions}
                    placeholder="请选择所属项目"
                    onChange={onChangeProject}
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="outStorehouseId"
                  label="调出仓库"
                  rules={[{ required: true, message: '请选择调出仓库' }]}
                >
                  <Select
                    placeholder="请选择调出仓库"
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
                  name="inStorehouseId"
                  label="调入仓库"
                  rules={[{ required: true, message: '请选择调入仓库' }]}
                >
                  <Select placeholder="请选择仓库">
                    {stashList.map((item: any) => (
                      <Select.Option key={item?.id} value={item?.id}>
                        {item?.storehouseName}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="allocationDate" label="调拨日期" rules={[{ required: true }]}>
                  <DatePicker
                    style={{ width: '100%' }}
                    disabledDate={(cur) => cur && dayjs().subtract(1, 'day').isAfter(cur as any)}
                  />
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
                      message.info('请选择调出仓库')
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
