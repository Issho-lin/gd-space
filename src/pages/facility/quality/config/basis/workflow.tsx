import { useApi, useColumn, useTable } from '@/hooks'
import { Table, FuncButton } from '@/components'
import { Row, Form, Select } from 'antd'
import { useCallback, useContext, useEffect, useState } from 'react'
import styles from './workflow.module.less'
import PersonSelect from '../../../components/PersonSelect'
import type { CheckedList } from '../../../components/PersonSelect'
import type { FormInstance } from 'antd/es/form'
import React from 'react'
import CreateWorkFlow from './add'
const EditableContext = React.createContext<FormInstance<any> | null>(null)
interface Item {
  handlerNames: number
  projectId: string
  roleNames: string
}
interface EditableRowProps {
  index: number
}
const EditableRow: React.FC<EditableRowProps> = ({ index, ...props }) => {
  const [form] = Form.useForm()
  return (
    <Form form={form} component={false}>
      <EditableContext.Provider value={form}>
        <tr {...props} />
      </EditableContext.Provider>
    </Form>
  )
}
interface EditableCellProps {
  title: React.ReactNode
  editable: boolean
  children: React.ReactNode
  dataIndex: keyof Item
  record: Item
  projectOptions: OptionsType[]
  selectPerson: () => void
}
const EditableCell: React.FC<EditableCellProps> = ({
  title,
  editable,
  children,
  dataIndex,
  record,
  selectPerson,
  projectOptions,
  ...restProps
}) => {
  const form = useContext(EditableContext)!

  useEffect(() => {
    if (form && dataIndex && record) {
      form.setFieldsValue({ [dataIndex]: record[dataIndex] })
    }
  }, [dataIndex, form, record])

  let childNode = children
  if (editable) {
    childNode = (
      <Form.Item
        style={{ margin: 0 }}
        name={dataIndex}
        rules={[
          {
            required: true,
            message: `${title} is required.`,
          },
        ]}
      >
        {title === '项目名称' ? (
          <Select options={projectOptions} placeholder="请选择项目名称" disabled />
        ) : (
          <Form.Item
            noStyle
            shouldUpdate={(prev, cur) =>
              prev.handlerNames !== cur.handlerNames || prev.roleNames !== cur.roleNames
            }
          >
            {() => {
              const handlerNames = record.handlerNames ? record.handlerNames : ''
              const roleNames = record.roleNames ? record.roleNames : ''
              const text = handlerNames
                ? roleNames
                  ? `${handlerNames},${roleNames}`
                  : handlerNames
                : roleNames
              return (
                <p>
                  {text} <a onClick={selectPerson}>选择</a>
                </p>
              )
            }}
          </Form.Item>
        )}
      </Form.Item>
    )
  }
  return <td {...restProps}>{childNode}</td>
}
const WorkFlow: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const {
    QualityCfg: { useQualityCfgBaseApi },
  } = useApi('Facility')
  const {
    total,
    checkTaskPage,
    checkTaskLoading,
    fetchEditCheckTaskApi,
    fetchCheckTaskPagesApi,
    fetchDeleteCheckTaskApi,
  } = useQualityCfgBaseApi()
  const { page, pageNum, pageSize, setPage } = useTable()
  const [showPerson, setShowPerson] = useState(false)
  const [showCreate, setShowCreate] = useState(false)
  const [projectId, setProjectId] = useState<number | undefined>(undefined)
  const [personList, setPersonList] = useState<CheckedList[]>([])
  const [form] = Form.useForm()
  const [createForm] = Form.useForm()

  const fetchList = useCallback(() => {
    fetchCheckTaskPagesApi({ ...page })
  }, [fetchCheckTaskPagesApi, page])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  const onPersonSelect = useCallback(
    (params: any) => {
      const res = handlerPersonList(params)
      fetchEditCheckTaskApi.run({ projectId, ...res } as any, () => {
        setPersonList([])
        setShowPerson(false)
        setProjectId(undefined)
        setPage({ pageNum: 1 })
      })
    },
    [fetchEditCheckTaskApi, projectId, setPage],
  )
  const onCreateWorkFlow = useCallback(
    (params) => {
      const res = handlerPersonList(params.person)
      fetchEditCheckTaskApi.run({ ...params, person: undefined, ...res }, () => {
        setShowCreate(false)
        createForm.resetFields()
        setPage({ pageNum: 1 })
      })
    },
    [fetchEditCheckTaskApi, setPage, createForm],
  )
  const onClick = useCallback(
    (action: string, record: any) => {
      if (action === 'delete') {
        // 删除 item
        fetchDeleteCheckTaskApi({ id: record.id }, () => {
          fetchList()
        })
      }
    },
    [fetchDeleteCheckTaskApi, fetchList],
  )
  const _columns = [
    {
      key: 'projectId',
      title: '项目名称',
      editable: true,
      width: '160px',
    },
    {
      key: 'person',
      title: '任务生成处理人',
      editable: true,
      align: 'center',
    },
  ]
  const mergedColumns = _columns.map((col) => {
    if (!col.editable) return col
    return {
      ...col,
      onCell: (record: any) => ({
        projectOptions,
        record,
        editable: col?.editable,
        title: col.title,
        dataIndex: col.key,
        form: form,
        selectPerson: () => {
          const handlerArr = record.handlerNames
            ? restore('employee', record.handlerNames, record.employees)
            : []
          const roleArr = record.roleNames ? restore('role', record.roleNames, record.roles) : []
          setShowPerson(true)
          setPersonList([...handlerArr, ...roleArr])
          setProjectId(record.projectId)
        },
      }),
    }
  })
  const [columns] = useColumn({
    _columns: mergedColumns,
    onClick,
    actions: ['delete'],
    width: 110,
  })

  const components = {
    body: {
      row: EditableRow,
      cell: EditableCell,
    },
  }

  return (
    <>
      <div className={styles.MaterielStatic}>
        <div className={styles.item}>任务生成处理人设置</div>
      </div>
      <Row justify="end" style={{ marginBottom: '20px' }}>
        <FuncButton code={['add']} onClick={() => setShowCreate(true)} />
      </Row>
      <Table
        components={components}
        columns={columns}
        dataSource={checkTaskPage}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        order
        loading={checkTaskLoading}
      />
      <PersonSelect
        visible={showPerson}
        onCancel={() => {
          setShowPerson(false)
          setProjectId(undefined)
        }}
        onSubmit={onPersonSelect}
        selectedList={personList}
      />
      <CreateWorkFlow
        projectOptions={projectOptions}
        visible={showCreate}
        createForm={createForm}
        onClose={() => setShowCreate(false)}
        onFinish={onCreateWorkFlow}
        confirmLoading={fetchEditCheckTaskApi.loading}
      />
    </>
  )
}
function handlerPersonList(arr) {
  const employees: any[] = []
  const posts: any[] = []
  for (let i = 0; i < arr.length; i++) {
    const type = arr[i].type
    if (type === 'employee') {
      employees.push({ employeeId: arr[i].id, employeeName: arr[i].name })
    } else {
      posts.push({ roleId: arr[i].id, roleName: arr[i].name })
    }
  }
  return { employees, posts }
}
function restore(target, namestr, idstr) {
  const nameArr = namestr.split(',')
  const idArr = idstr.split(',')
  const res: any[] = []
  for (let i = 0; i < nameArr.length; i++) {
    res.push({ key: `${target}_${idArr[i]}`, id: idArr[i] - 0, name: nameArr[i], type: target })
  }
  return res
}
export default WorkFlow
