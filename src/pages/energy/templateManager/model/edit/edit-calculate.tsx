import { useLocation } from 'react-router-dom'
import styles from './edit.module.less'
import { Button, Form, Modal, Select, Table } from '@components'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useApi, useColumn } from '@hooks'
import { Empty, InputNumber, Row } from 'antd'
import DrawerDevice from './edit-device'
import { calculationMethodMap, calculationMethodOpt } from '@/constans/enery'
import { EnergyGraph } from '@/api/energy'
import ExpressionRule, { expressionItem, ExpressionKey } from './expression'

interface EditableCellProps extends React.HTMLAttributes<HTMLElement> {
  editing: boolean
  dataIndex: string
  title: any
  inputType: 'number' | 'select'
  record: any
  index: number
  opts: any[]
}
const EditableCell: React.FC<React.PropsWithChildren<EditableCellProps>> = ({
  editing,
  dataIndex,
  title,
  inputType,
  record,
  index,
  children,
  opts,
  ...restProps
}) => {
  const inputNode =
    inputType === 'number' ? (
      <InputNumber style={{ width: 80 }} max={100} min={0} />
    ) : (
      <Select options={opts} placeholder={`请输入 ${title}!`} style={{ width: 80 }} />
    )

  return (
    <td {...restProps}>
      {editing ? (
        <Form.Item
          name={dataIndex}
          noStyle
          rules={[
            {
              required: true,
              message: `请输入 ${title}!`,
            },
          ]}
        >
          {inputNode}
        </Form.Item>
      ) : (
        children
      )}
    </td>
  )
}
interface IP {
  id?: string
  onUpdata: VoidFunction
  treeList: EnergyGraph.ResGraphModelTreeData[]
}
const EditCalculate: React.FC<IP> = ({ id, onUpdata, treeList }) => {
  const location = useLocation()
  const [modal, contextHolder] = Modal.useModal()

  const [visible, setVisible] = useState(false)
  const [drawerVisible, setDrawerVisible] = useState(false)

  const { useCommonApi, useEnergyModelApi } = useApi('EnergyGraph')
  const { configura, querySubitemConfiguraApi } = useCommonApi()

  // const subItemData = useMemo(() => {
  //   return treeList.find((s) => s.id === id)
  // }, [treeList, id])

  const {
    createEnergyModelCalculate,
    updateMeteringEquipment,
    deleteEnergyModelCalculate,
    updateEnergyModelCalculate,
  } = useEnergyModelApi()

  const fetchConfigura = useCallback(() => {
    if (id === undefined) return
    querySubitemConfiguraApi.run({ subItemId: id })
  }, [id])

  useEffect(() => {
    fetchConfigura()
  }, [id])

  // Modal
  const [ModalForm] = Form.useForm()

  const [tableData, setTableData] = useState<EnergyGraph.equipmentVOList[]>([])

  const disTableCells = useMemo(() => {
    return tableData.map((i) => i.deviceId)
  }, [tableData])

  useEffect(() => {
    setTableData(configura?.equipmentVOList ?? [])
  }, [configura])

  const [editingId, setEditingId] = useState<number>()

  const isEditing = (record: EnergyGraph.equipmentVOList) => record.id === editingId

  const ModelEdit = useCallback(() => {
    setVisible(true)
    ModalForm.setFieldsValue({
      statisticType: configura?.statisticType,
    })
    const rule = (str) => {
      const idx = treeList.findIndex((v) => v.id === str)
      if (['+', '-', '*', '/', '(', ')'].includes(str)) {
        return ExpressionKey.OPERATOR
      } else if ([',+,', ',-,', ',*,', ',/,', ',(,', ',),'].includes(str)) {
        return ExpressionKey.OPERATOR
      } else if (idx !== -1) {
        return ExpressionKey.SUBITEM
      } else {
        return ExpressionKey.CUSTOM
      }
    }
    if (configura?.expression?.length) {
      const expressionArr = configura?.expression
        .split('#')
        .filter((v) => !!v)
        .map((v) => ({
          type: rule(v),
          val: v,
        }))
      setInitVal(expressionArr)
      ModalForm.setFieldValue('expression', expressionArr)
    } else {
      setInitVal([])
    }
  }, [configura])

  const ModalFinish = useCallback(
    (values: any) => {
      const params = { ...values, modelSubitemId: id }
      if (values.statisticType === 3) {
        const expression = values.expression.map((v) => v.val).join('#')
        params.expression = expression ? `#${expression}#` : undefined
        delete params.preview
      }
      updateMeteringEquipment.run(params, () => {
        onUpdata()
        fetchConfigura()
        setVisible(false)
      })
    },
    [id, onUpdata],
  )

  const tableCellFinish = useCallback(() => {
    const vas = ModalForm.getFieldsValue()
    if (editingId !== undefined) {
      const params = {
        id: editingId,
        readParameter: null,
        calculationMethod: vas.calculationMethod,
        calculateProportion: vas.calculateProportion,
      }

      updateEnergyModelCalculate.run(params, () => {
        setEditingId(undefined)
        onUpdata()
        fetchConfigura()
      })
    }
  }, [ModalForm, editingId, fetchConfigura, onUpdata])
  const tatbeCellEdit = (record: EnergyGraph.equipmentVOList) => {
    ModalForm.setFieldsValue({
      calculationMethod: record.calculationMethod,
      calculateProportion: record.calculateProportion,
    })
    setEditingId(record.id)
  }
  const tableCellCancel = () => {
    setEditingId(undefined)
  }
  const tableCellDelete = useCallback(
    (record: EnergyGraph.equipmentVOList) => {
      modal.confirm({
        title: `是否确定删除此计量表?`,
        centered: true,
        getContainer: () => document.getElementById('calculate') || document.body,
        onOk: () => {
          deleteEnergyModelCalculate.run({ id: record.id }, () => {
            onUpdata()
            fetchConfigura()
          })
        },
      })
    },
    [onUpdata, fetchConfigura],
  )

  const drawerFinish = useCallback(
    (values: EnergyGraph.ResEnergyModelDevicePage[]) => {
      if (id !== undefined) {
        const params = {
          modelSubitemId: id,
          meteringEquipmentDeviceList: values.map((v) => ({
            deviceId: v.deviceId,
            deviceName: v.deviceName,
            deviceCode: v.deviceCode,
          })),
        }
        createEnergyModelCalculate.run(params, fetchConfigura)
      }
    },
    [id, fetchConfigura],
  )

  const [columns] = useColumn({
    showCount: 5,
    _columns: [
      {
        key: 'deviceCode',
        title: '设备编码',
      },
      {
        key: 'deviceName',
        title: '设备名称',
      },
      {
        key: 'readParameter',
        title: '读取参数',
      },
      {
        key: 'calculationMethod',
        title: '计算方式',
        render: (v: string) => {
          return calculationMethodMap.get(v)
        },
        onCell: (record: EnergyGraph.equipmentVOList) => ({
          record,
          inputType: 'text',
          dataIndex: 'calculationMethod',
          title: '计算方式',
          editing: isEditing(record),
          opts: calculationMethodOpt,
        }),
      },
      {
        key: 'calculateProportion',
        title: '计算比例',
        render: (v) => `${v}%`,
        onCell: (record: EnergyGraph.equipmentVOList) => ({
          record,
          inputType: 'number',
          dataIndex: 'calculateProportion',
          title: '计算比例',
          editing: isEditing(record),
        }),
      },
    ],
    actions: ['edit', 'delete'],
    fixed: 'right',
    width: 120,
    renderCustom: {
      edit: (record: EnergyGraph.equipmentVOList) => {
        const editable = isEditing(record)
        if (editable) {
          return <a onClick={tableCellFinish}>保存</a>
        } else {
          return <a onClick={() => tatbeCellEdit(record)}>编辑</a>
        }
      },
      delete: (record: EnergyGraph.equipmentVOList) => {
        const editable = isEditing(record)
        if (editable) {
          return <a onClick={tableCellCancel}>取消</a>
        } else {
          return <a onClick={() => tableCellDelete(record)}>删除</a>
        }
      },
    },
  })

  const [expressionVal, setExpressionVal] = useState<string>()
  const [initVal, setInitVal] = useState<expressionItem[]>([])

  const onChange = (val: expressionItem[]) => {
    setExpressionVal(
      val
        .map((v) => {
          if (v.type === ExpressionKey.SUBITEM) {
            return treeList.find((t) => t.id === v.val)?.subItemName
          } else if (v.type === ExpressionKey.OPERATOR) {
            const arr = v.val.split(',')
            return arr.length === 3 ? arr[1] : arr[0]
          } else {
            return v.val
          }
        })
        .join(' '),
    )
  }

  const renderExpression = useCallback(() => {
    const rule = (str) => {
      const idx = treeList.findIndex((v) => v.id === str)
      if (['+', '-', '*', '/', '(', ')'].includes(str)) {
        return { type: ExpressionKey.OPERATOR, value: str }
      } else if ([',+,', ',-,', ',*,', ',/,', ',(,', ',),'].includes(str)) {
        return { type: ExpressionKey.OPERATOR, value: str.split(',')[1] }
      } else if (idx !== -1) {
        return { type: ExpressionKey.SUBITEM, value: treeList[idx].subItemName }
      } else {
        return { type: ExpressionKey.CUSTOM, value: str }
      }
    }
    const expressionArr = configura?.expression
      .split('#')
      .filter((v) => !!v)
      .map((v) => {
        const res = rule(v)
        return {
          type: res.type,
          val: res.value,
        }
      })
    return expressionArr?.map((v) => v.val).join(' ')
  }, [configura, treeList])

  return (
    <>
      <div className={styles.box} id="calculate">
        <div className={styles.header}>
          <div className={styles.title}>计量配置</div>
          {location.state.isPreview ? null : (
            <Button type="text" onClick={ModelEdit}>
              编辑
            </Button>
          )}
        </div>
        {configura?.statisticType === 1 ? (
          '取下级分项计量的总和'
        ) : configura?.statisticType === 2 ? (
          <Table
            rowKey="id"
            dataSource={configura?.equipmentVOList ?? []}
            pagination={false}
            columns={[
              { key: 'deviceName', title: '设备名称' },
              { key: 'calculateProportion', title: '计算比例', render: (v) => `${v}%` },
            ]}
          />
        ) : configura?.statisticType === 3 ? (
          renderExpression()
        ) : (
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ marginTop: 50 }} />
        )}
      </div>
      <Modal
        title="编辑"
        width={1020}
        open={visible}
        onOk={ModalForm.submit}
        onCancel={() => setVisible(false)}
        getContainer={() => document.getElementById('calculate') || document.body}
      >
        <Form
          form={ModalForm}
          onFinish={ModalFinish}
          layout={{ labelCol: { span: 2 }, wrapperCol: { span: 22 } }}
        >
          <Form.Item label="表具列表" name="statisticType">
            <Select
              style={{ width: 300 }}
              placeholder="请选择表具列表"
              getPopupContainer={() => document.getElementById('calculate') || document.body}
            >
              {/* <Select.Option value={1} disabled={!subItemData?.hasChild}> */}
              <Select.Option value={1}>取下一级分项的总和</Select.Option>
              <Select.Option value={2}>关联计量表</Select.Option>
              <Select.Option value={3}>表达式计算</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item
            shouldUpdate={(prev, cur) => prev.statisticType !== cur.statisticType}
            wrapperCol={{ span: 24 }}
          >
            {({ getFieldValue }) => {
              const type = getFieldValue('statisticType')
              return type === 2 ? (
                <Row justify="end">
                  <Button
                    type="primary"
                    style={{ height: 40 }}
                    onClick={() => setDrawerVisible(true)}
                  >
                    关联计量表
                  </Button>
                </Row>
              ) : null
            }}
          </Form.Item>
          <Form.Item shouldUpdate={(prev, cur) => prev.statisticType !== cur.statisticType} noStyle>
            {({ getFieldValue }) => {
              const type = getFieldValue('statisticType')
              if (type === 2) {
                return (
                  <Table
                    rowKey="id"
                    order
                    components={{
                      body: {
                        cell: EditableCell,
                      },
                    }}
                    dataSource={tableData}
                    pagination={false}
                    columns={columns}
                  />
                )
              } else if (type === 3) {
                return (
                  <>
                    <Form.Item label="表达式" name="expression" required={true}>
                      <ExpressionRule
                        treeList={treeList.filter((v) => v.id !== id)}
                        onChange={onChange}
                        initVal={initVal}
                      />
                    </Form.Item>
                    <Form.Item label="预览" name="preview">
                      <span>{expressionVal}</span>
                    </Form.Item>
                  </>
                )
              } else {
                return null
              }
            }}
          </Form.Item>
        </Form>
      </Modal>
      <DrawerDevice
        getContainer={() => document.getElementById('calculate') || document.body}
        visible={drawerVisible}
        onClose={() => setDrawerVisible(false)}
        onFinish={drawerFinish}
        disabelIds={disTableCells}
      />
      {contextHolder}
    </>
  )
}
export default EditCalculate
