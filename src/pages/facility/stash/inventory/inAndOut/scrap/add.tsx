/*
 * @Author: liuyue
 * @Date: 2023-06-27 11:09:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 15:13:04
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, Drawer, Form, Select, SubTitle, Table } from '@/components'
import { Col, Input, Row, message } from 'antd'
import styles from './add.module.less'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useApi, useAuth, useColumn, useTable } from '@/hooks'
import { useInAddColumns } from './const'
import AddMateriel from './addMateriel'
import PersonOnlySelect from '@/pages/facility/components/PersonOnlySelect'
import { useUserStore } from '@store/user'

type PropsType = {
  visible: boolean
  form: any
  isDraft: boolean
  draftData: any
  onClose: () => void
  onFinish: (v: any) => void
  confirmLoading?: boolean
}

const AddForm: React.FC<PropsType> = ({ visible, form, isDraft, draftData, onClose, onFinish, confirmLoading }) => {
  const {
    StashManage: { useStashListByProject },
    StashCommon: { useUserEmployee },
  } = useApi('Facility')

  const { stashList, fetchStashListByProject } = useStashListByProject()

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  //申请人
  // const { userId } = useAuth()
  const userId = useUserStore(state => state.userId)
  const { getOneByUserId, employeeInfo } = useUserEmployee()

  useEffect(() => {
    if (userId && !isDraft) {
      getOneByUserId(userId)
    }
  }, [getOneByUserId, userId, isDraft])

  useEffect(() => {
    if (visible) {
      if (isDraft) {
        const { realName } = draftData
        form.setFieldsValue({
          realName: realName,
        })
      } else {
        form.setFieldsValue({
          realName: employeeInfo?.employeeName + `(${employeeInfo?.employeeCode})`,
        })
      }
    }
  }, [form, employeeInfo, visible, isDraft, draftData])

  //采购人
  const [showEmployeePerson, setShowEmployeePerson] = useState(false)
  const [employeePersonList, setEmployeePersonList] = useState<any[]>([])

  const employeeName = useMemo(() => {
    if (!employeePersonList) return undefined
    console.log({ employeePersonList })
    return employeePersonList
      ?.map((item: any) => {
        return item.name + `(${item.code})`
      })
      ?.join(',')
  }, [employeePersonList])

  const onEmployeePersonSelect = (value: any) => {
    setEmployeePersonList(value)
    setShowEmployeePerson(false)
  }

  useEffect(() => {
    form.setFieldsValue({
      approverName: employeeName,
      contactInformation: employeePersonList?.[0]?.mobile,
    })
  }, [employeeName, employeePersonList, form])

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
    if (visible) {
      fetchProjectOptions()
      setEmployeePersonList([])
      setStorehouseId(undefined)
      setInventoryMaterials([])
      if (isDraft) {
        const { _employeePersonList, _projectId, _storehouseId, _scrapMaterialList } = draftData
        console.log({ _employeePersonList })
        setEmployeePersonList(_employeePersonList)
        setStorehouseId(_storehouseId)
        setInventoryMaterials(_scrapMaterialList)
        fetchStashListByProject({ projectId: _projectId })
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible])
  useEffect(() => {
    setSelectedKeys(inventoryMaterials?.map((item: any) => item.materialId))
  }, [inventoryMaterials])

  const onMaterielFinish = useCallback((key, row) => {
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
      console.log([...filterInventoryMaterials, ...newInventoryMaterials])
      return [...filterInventoryMaterials, ...newInventoryMaterials]
    })
    setMaterielVisible(false)
  }, [])

  const handleAction = useCallback(
    (type: string, record: any) => {
      if (type === 'delete') {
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
    const sum = inventoryMaterials.reduce((t, item: any) => {
      return t + (+item.scrapQty || 0)
    }, 0)
    form.setFieldsValue({
      materialTotal: sum.toFixed(2),
    })
  }, [form, inventoryMaterials])

  const [recordStatus, setRecordStatus] = useState(0)

  const onFormFinish = useCallback(
    (values) => {
      if (inventoryMaterials?.length === 0) {
        message.error('请选择物料')
        return
      }
      const hasEmpty = inventoryMaterials.some((item) => {
        return !item.scrapQty
      })
      if (hasEmpty) {
        message.error('请填写报废数量')
        return
      }

      const params = {
        ...values,
        storehouseCode: stashList?.find((item: { id: any }) => item.id === values.storehouseId)
          ?.storehouseCode,
        storehouseName: stashList?.find((item: { id: any }) => item.id === values.storehouseId)
          ?.storehouseName,
        realName: undefined,
        recordStatus: recordStatus,
        projectName: projectOptions.find((item) => item.value === values.projectId)?.label,
        approverName: employeePersonList?.[0]?.name,
        approverCode: employeePersonList?.[0]?.code,
        approver: employeePersonList?.[0]?.id,
      }

      params.scrapMaterials = inventoryMaterials?.map((item) => {
        return {
          id: item.id,
          materialId: item.materialId,
          materialCode: item.materialCode,
          materialClassification: item.materialClassification,
          materialClassificationName: item.materialClassificationName,
          materialName: item.materialName,
          unitOfMeas: item.unitOfMeas,
          unitOfMeasName: item.unitName,
          brand: item.brand,
          storeLocation: item.storeLocation,
          stockQty: item.stockQty,
          scrapQty: item.scrapQty,
          materialSpecs: item.materialSpecs,
        }
      })
      console.log('AddOrEdit', params)
      onFinish(params)
    },
    [inventoryMaterials, stashList, recordStatus, projectOptions, employeePersonList, onFinish],
  )

  //重置
  useEffect(() => {
    if (!visible) {
      setStorehouseId(undefined)
      setInventoryMaterials([])
      setEmployeePersonList([])
      form.resetFields()
    }
  }, [form, visible])

  const onChangeProject = (v: number) => {
    form.setFieldsValue({ storehouseId: undefined })
    setStorehouseId(undefined)
    fetchStashListByProject({ projectId: v })
  }

  return (
    <Drawer
      title="新增报废"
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
                <Form.Item name="realName" label="申请人（工号）">
                  <Input placeholder="请输入制单人" maxLength={30} disabled />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="materialTotal" label="物料总数量">
                  <Input placeholder="请输入物料总数量" maxLength={30} disabled />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="approverName" label="审核人（工号）" rules={[{ required: true }]}>
                  <Input
                    placeholder="请选择审核人"
                    maxLength={30}
                    onClick={() => setShowEmployeePerson(true)}
                    autoComplete="off"
                    // readOnly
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
                  label="出库仓库"
                  rules={[{ required: true, message: '请选择出库仓库' }]}
                >
                  <Select
                    placeholder="请选择仓库"
                    value={storehouseId}
                    onChange={(v) => {
                      setStorehouseId(v)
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

              <Col span={24}>
                <Form.Item name="remark" label="备注">
                  <Input.TextArea rows={4} placeholder="请输入物料用途" maxLength={200} showCount />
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
                {/* <Import onDownload={onDownloadTemplate} onImport={onImportMaterial as any} /> */}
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
            setRecordStatus(1) //待审核
            form.submit()
          }}
          loading={recordStatus === 1 && confirmLoading}
        >
          提交
        </Button>
        <Button
          type="primary"
          onClick={() => {
            setRecordStatus(0) //草稿
            form.submit()
          }}
          loading={recordStatus === 0 && confirmLoading}
        >
          暂存
        </Button>
        <Button onClick={onClose}>取消</Button>
      </div>
    </Drawer>
  )
}
export default AddForm
