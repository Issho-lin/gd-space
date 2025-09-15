/*
 * @Author: liuyue
 * @Date: 2023-06-27 11:09:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-06 10:08:12
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Form, Modal, Select } from '@/components'
import PersonSelect from '@/pages/facility/components/PersonSelect'
import { Input, Radio, Switch } from 'antd'
import { useCallback, useEffect, useMemo, useState } from 'react'
import Address from './address'
import { useApi } from '@/hooks'

type PropsType = {
  visible: boolean
  form: any
  onClose: () => void
  onFinish: (v: any, f: any) => void
  editId: any
  projectOptions: any
  editedData: any
  confirmLoading?: boolean
}

const AddForm: React.FC<PropsType> = ({
  visible,
  form,
  onClose,
  onFinish,
  editId,
  projectOptions,
  editedData,
  confirmLoading
}) => {
  const {
    StashManage: { useStashApi },
  } = useApi('Facility')
  const { stashCode, fetchStashCode } = useStashApi()

  const [thresholdRemindFlag, setThresholdRemindFlag] = useState(false)

  const [showPerson, setShowPerson] = useState(false)
  const [personList, setPersonList] = useState<any[]>([])

  const [projectId, setProjectId] = useState<any>()
  const [projectName, setProjectName] = useState<any>()
  const [storehouseName, setStorehouseName] = useState<any>()

  const [buildingInfo, setBuildingInfo] = useState<any>()
  const [houseInfo, setHouseInfo] = useState<any>()

  const [selAddress, setSelAddress] = useState<any>([])

  //自动生成仓库编码
  useEffect(() => {
    if (visible && !editId && projectId && projectName && storehouseName) {
      fetchStashCode({
        projectId: projectId,
        projectName: projectName,
        storehouseName: storehouseName,
      })
    }
  }, [editId, fetchStashCode, projectId, projectName, storehouseName, visible])

  useEffect(() => {
    if (stashCode) {
      form.setFieldsValue({
        storehouseCode: stashCode,
      })
    }
  }, [form, stashCode])

  // 导入前的表单选择（项目，楼栋）
  const handleAddressChange = useCallback((v, o) => {
    if (Array.isArray(v)) {
      setBuildingInfo(o?.[0])
      setHouseInfo(o?.[1])
    } else {
      setBuildingInfo(undefined)
      setHouseInfo(undefined)
    }
  }, [])

  const personName = useMemo(() => {
    return personList
      .map((item) => {
        return item.name
      })
      ?.join(',')
  }, [personList])

  const onPersonSelect = (value: any) => {
    console.log(value)
    setPersonList(value)
    setShowPerson(false)
  }

  //回显
  useEffect(() => {
    if (visible) {
      if (!editId) {
        form.setFieldsValue({
          isExosystemStorehouse: 0,
          storehouseType: 2,
          mgrType: 1,
          thresholdRemind: true,
        })

        setThresholdRemindFlag(true)
      } else {
        const ary: any[] = []
        const employeeList = editedData?.employeeList
        const roleList = editedData?.roleList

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
            id: item.roleId,
            name: item.roleName,
            type: 'role',
            key: `role_${item.roleId}`,
          })),
        )

        console.log(ary)

        setPersonList(ary.flat().filter(item => item))
        setThresholdRemindFlag(!!editedData?.thresholdRemind)
        form.setFieldsValue({
          thresholdRemind: !!editedData?.thresholdRemind,
        })

        setProjectId(editedData?.projectId)

        if (editedData?.buildingId && editedData?.houseId) {
          setSelAddress([editedData?.buildingId, editedData?.houseId])
        }
        if (editedData?.buildingId && !editedData?.houseId) {
          setSelAddress([editedData?.buildingId])
        }
      }
    }
  }, [editId, editedData, form, visible])

  useEffect(() => {
    form.setFieldsValue({
      person: personName,
      personList: personList,
    })
  }, [form, personList, personName])

  const onFormClose = useCallback(() => {
    onClose()
    setPersonList([])
    setThresholdRemindFlag(false)
    setProjectId(undefined)
    setProjectName(undefined)
    setStorehouseName(undefined)

    setSelAddress([])
    setBuildingInfo(undefined)
    setHouseInfo(undefined)
  }, [onClose])

  const onFormFinish = useCallback(
    (values) => {
      const employees = personList
        .filter((item) => item.type === 'employee')
        .map((item) => ({
          employeeId: item.id,
          employeeName: item.name,
        }))

      const roles = personList
        .filter((item) => item.type === 'role')
        .map((item) => ({
          roleId: item.id,
          roleName: item.name,
        }))

      const params = {
        ...values,
        projectName: projectOptions.find((item: any) => item.value === values.projectId)?.label,
        thresholdRemind: values.thresholdRemind ? 1 : 0, //0-不提醒,1-提醒
        employees: employees,
        roles: roles,
        buildingId: buildingInfo?.value,
        buildingName: buildingInfo?.label,
        houseId: houseInfo?.value,
        houseName: houseInfo?.label,
        person: undefined,
        buildingAndhouse: undefined,
      }

      onFinish(params, onFormClose)
    },
    [
      buildingInfo?.label,
      buildingInfo?.value,
      houseInfo?.label,
      houseInfo?.value,
      onFinish,
      onFormClose,
      personList,
      projectOptions,
    ],
  )

  return (
    <Modal
      open={visible}
      title={'仓库新增'}
      width={600}
      onCancel={onFormClose}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        onFinish={onFormFinish}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 16 } }}
      >
        <Form.Item
          name="projectId"
          label="适用项目"
          rules={[{ required: true, message: '请选择适用项目' }]}
        >
          <Select
            placeholder="请选择适用项目"
            options={projectOptions}
            value={projectId}
            onChange={(v, o: any) => {
              setProjectId(v)
              setProjectName(o?.label)
            }}
          />
        </Form.Item>
        <Form.Item name="storehouseName" label="仓库名称" rules={[{ required: true }]}>
          <Input
            placeholder="请输入仓库名称"
            maxLength={30}
            value={storehouseName}
            onChange={(e) => {
              setStorehouseName(e.target.value)
            }}
          />
        </Form.Item>
        <Form.Item name="storehouseCode" label="仓库编码" rules={[{ required: true }]}>
          <Input placeholder="请输入仓库编码" maxLength={30} disabled readOnly />
        </Form.Item>

        <Form.Item name="isExosystemStorehouse" label="外围系统仓库" rules={[{ required: false }]}>
          <Radio.Group disabled={!!editId}>
            <Radio value={0}>否</Radio>
            <Radio value={1}>是</Radio>
          </Radio.Group>
        </Form.Item>

        <Form.Item name="storehouseType" label="仓库类型" rules={[{ required: false }]}>
          <Radio.Group>
            <Radio value={2}>正常仓</Radio>
            <Radio value={1}>废品仓</Radio>
          </Radio.Group>
        </Form.Item>

        <Form.Item name="mgrType" label="管理类型" rules={[{ required: false }]}>
          <Radio.Group disabled={!!editId}>
            <Radio value={1}>非固定资产</Radio>
            <Radio value={2}>固定资产</Radio>
          </Radio.Group>
        </Form.Item>

        <Form.Item name="buildingAndhouse" label="仓库地址" rules={[{ required: false }]}>
          <Address
            onChange={handleAddressChange}
            projectId={projectId}
            selectValue={selAddress}
            originProjectId={editedData?.projectId}
          />

          <Form.Item
            name="address"
            label=""
            rules={[{ required: false }]}
            style={{ marginBottom: 0, marginTop: 10 }}
          >
            <Input.TextArea rows={2} placeholder="请输入详情地址" maxLength={500} showCount />
          </Form.Item>
        </Form.Item>

        <Form.Item name="area" label="仓库面积" rules={[{ required: false }]}>
          <Input
            placeholder="请输入仓库面积"
            maxLength={8}
            showCount
            addonAfter={'㎡'}
            type={'number'}
            onChange={(e) => {
              //保留两位小数 最多8个字符
              form.setFieldsValue({
                area: e.target.value
                  .replace(/[^\d.]/g, '')
                  .replace(/\.{2,}/g, '.')
                  .replace('.', '$#$')
                  .replace(/\./g, '')
                  .replace('$#$', '.')
                  .replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3')
                  .substring(0, 8),
              })
            }}
          />
        </Form.Item>

        <Form.Item name="thresholdRemind" label="阈值提醒" rules={[{ required: false }]}>
          <Switch
            autoFocus={true}
            checkedChildren="开"
            unCheckedChildren="关"
            checked={thresholdRemindFlag}
            onChange={(checked) => setThresholdRemindFlag(checked)}
          />
        </Form.Item>

        <Form.Item
          name="person"
          label="仓库管理员"
          rules={[{ required: true, message: '请选择仓库管理员' }]}
        >
          <Input
            placeholder="请选择仓库管理员"
            maxLength={30}
            onClick={() => setShowPerson(true)}
            readOnly
          />
        </Form.Item>

        <Form.Item name="remark" label="备注" rules={[{ required: false }]}>
          <Input.TextArea rows={2} placeholder="请输入备注" maxLength={200} showCount />
        </Form.Item>
      </Form>

      <PersonSelect
        visible={showPerson}
        onCancel={() => setShowPerson(false)}
        onSubmit={onPersonSelect}
        selectedList={personList}
      />
    </Modal>
  )
}
export default AddForm
