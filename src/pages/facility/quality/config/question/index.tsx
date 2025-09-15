import { withImport } from '@/hoc'
import { Form, FuncButton, Button, NewTitle, Table, Modal } from '@/components'
import FilterForm from './filter'
import { _columns } from './const'
import { useCallback, useEffect, useReducer, useState } from 'react'
import { useApi, useColumn } from '@/hooks'
import AddQuestion from './add'
import Main from '@/layouts/main'
const Import = withImport(<Button type="primary">导入</Button>)
const QualityConfigQuestion: React.FC = () => {
  const {
    QualityCfg: { useQualityQuestionApi },
  } = useApi('Facility')
  const {
    loading,
    questionClassifyTree,
    getQuestionClassifyTree,
    deleteQuestionClassify,
    addQuestionClassify,
    editQuestionClassify,
    exportQuestionClassify,
    importTemplateQuestionClassify,
  } = useQualityQuestionApi()
  const [filterForm] = Form.useForm()
  // 条件查询参数
  const [filters, updateFilters] = useReducer(() => {
    return filterForm.getFieldsValue()
  }, {})
  // 搜索列表
  const fetchList = useCallback(() => {
    getQuestionClassifyTree(filters)
  }, [filters, getQuestionClassifyTree])

  const [expandedRowKeys, setExpandedRowKeys] = useState<number[]>([])
  // 导出
  const onExport = useCallback(() => {
    exportQuestionClassify.run()
  }, [exportQuestionClassify])
  // 下载模板
  const onDownloadTemplate = () => {
    importTemplateQuestionClassify()
  }
  // 新增分类标记
  const [showAdd, setShowAdd] = useState(false)
  //   添加层级
  const [addLevel, setAddLevel] = useState<string>('sibling')
  // 当前分类层级
  const [level, setLevel] = useState<number>(1)
  //   编辑id
  const [id, setId] = useState<number>()
  const [parent, setParent] = useState<{ parentId: number | null; parentName: string | null }>()
  // 新增表单对象
  const [addForm] = Form.useForm()
  // 点击新增
  const onAdd = (_level: string, record: (typeof questionClassifyTree)[0]) => {
    setShowAdd(true)
    setAddLevel(_level)
    setId(undefined)
    if (_level === 'children') {
      setParent({ parentName: record.classificationName, parentId: record.id })
      setLevel(record.level + 1)
    } else {
      if (record.level !== 1)
        setParent({ parentName: record.parentName, parentId: record.parentId })
      setLevel(record.level)
    }
    addForm.setFieldsValue({
      parentName: record.classificationName,
    })
  }
  // 点击编辑
  const onEdit = (record: (typeof questionClassifyTree)[0]) => {
    setShowAdd(true)
    setAddLevel('sibling')
    setId(record.id)
    addForm.setFieldsValue({
      classificationName: record.classificationName,
      classificationCode: record.classificationCode,
    })
  }
  const [modal, contextHolder] = Modal.useModal()
  // 点击删除
  const onDelete = (record: (typeof questionClassifyTree)[0]) => {
    modal.confirm({
      title: `确定删除分类【${record.classificationName}】`,
      centered: true,
      onOk: () => {
        deleteQuestionClassify({ id: record.id }, updateFilters)
      },
    })
  }
  // 表格操作
  const onAction = (code: string, record: (typeof questionClassifyTree)[0]) => {
    switch (code) {
      case 'edit':
        onEdit(record)
        break
      case 'delete':
        onDelete(record)
        break
      default:
        break
    }
  }
  // 表格配置
  const [columns] = useColumn({
    _columns,
    actions: ['add', 'edit', 'delete'],
    fixed: 'right',
    width: 220,
    onClick: onAction,
    renderCustom: {
      add: (record: (typeof questionClassifyTree)[0]) => {
        // level 3级 无法再继续向下添加子问题
        if (record.level === 3) {
          return <a onClick={() => onAdd('sibling', record)}>新增同级</a>
        }
        return [
          <a key={1} onClick={() => onAdd('sibling', record)}>
            新增同级
          </a>,
          <a key={2} onClick={() => onAdd('children', record)}>
            新增下级
          </a>,
        ]
      },
      delete: (record: (typeof questionClassifyTree)[0]) => {
        // 默认列 不允许进行删除
        if (record.isDefault === 0) {
          return null
        }
        return <a>删除</a>
      },
    },
  })
  const onFinish = (values: any) => {
    if (values.id) {
      editQuestionClassify.run(values, () => {
        updateFilters()
        setShowAdd(false)
        addForm.resetFields()
      })
    } else {
      const params = {
        ...values,
        saveType: addLevel === 'sibling' ? 1 : 2,
        level,
        ...parent,
      }
      addQuestionClassify.run(params, () => {
        updateFilters()
        setShowAdd(false)
        setParent({ parentId: null, parentName: null })
        addForm.resetFields()
      })
    }
  }
  useEffect(() => {
    fetchList()
  }, [fetchList])

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            showCount={2}
            code={['import', 'export']}
            render={{
              import: (
                <Import
                  module={'facilityQualityConfigQuestion'}
                  icon="import"
                  onDownload={onDownloadTemplate}
                  onSuccess={updateFilters}
                />
              ),
              export: (
                <Button
                  type="primary"
                  icon="export"
                  onClick={onExport}
                  loading={exportQuestionClassify.loading}
                >
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={updateFilters} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={questionClassifyTree}
        pagination={false}
        loading={loading}
        scrollY="calc(100vh - 300px)"
        expandable={{
          expandedRowKeys,
          onExpandedRowsChange: setExpandedRowKeys as any,
        }}
      />
      <AddQuestion
        form={addForm}
        visible={showAdd}
        addLevel={addLevel}
        id={id}
        onCancel={() => {
          setShowAdd(false)
          addForm.resetFields()
        }}
        onFinish={onFinish}
        confirmLoading={addQuestionClassify.loading || editQuestionClassify.loading}
      />
      {contextHolder}
    </Main>
  )
}
export default QualityConfigQuestion
