/*
 * @Author:liuyue
 * @Date:  2023-07-06 15:49:08
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 16:40:19
 * @Description: 分类设置
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import AddClassify from './add'
import { _columns } from './const'
import { withImport } from '@/hoc'
import DormancySet from './dormancy'

const Import = withImport(
  <Button type="primary" icon="import">
    导入
  </Button>,
)

const StashClassify: React.FC = () => {
  const {
    StashClassify: { useStashClassifyApi },
  } = useApi('Facility')
  const {
    loading,
    stashClassifyTree,
    getStashClassifyTree,
    addStashClassify,
    editStashClassify,
    deletStashClassify,
    setStashDormancy,
  } = useStashClassifyApi()

  const fetchList = useCallback(() => {
    getStashClassifyTree({})
  }, [getStashClassifyTree])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  // 新增分类标记
  const [showAdd, setShowAdd] = useState(false)
  // 添加层级
  const [addLevel, setAddLevel] = useState<string>('sibling')
  // 新增表单对象
  const [addForm] = Form.useForm()
  // 编辑id
  const [id, setId] = useState<number>()
  // 当前操作表格行数据
  const [currentRow, setCurrentRow] = useState<typeof stashClassifyTree[0]>()
  // 点击新增
  const onAdd = (_level: string, record: typeof stashClassifyTree[0]) => {
    console.log(_level, record)
    setAddLevel(_level)
    setShowAdd(true)
    setId(undefined)
    setCurrentRow(record)
    addForm.setFieldsValue({
      parentName: _level === 'sibling' ? record.parentName : record.classificationName,
    })
  }
  // 点击编辑
  const onEdit = (record: typeof stashClassifyTree[0]) => {
    setShowAdd(true)
    setAddLevel('sibling')
    setId(record.id)
    setCurrentRow(record)
    addForm.setFieldsValue({
      parentName: record.parentName,
      classificationName: record.classificationName,
      code: record.code,
    })
  }
  // 点击删除
  const onDelete = (record: typeof stashClassifyTree[0]) => {
    deletStashClassify(
      {
        id: record.id,
      },
      () => fetchList(),
    )
  }
  // 呆滞期设置
  const [dormancyVisible, setDormancyVisible] = useState(false)
  const [dormancyForm] = Form.useForm()
  const onDormancy = (record: typeof stashClassifyTree[0]) => {
    setDormancyVisible(true)
    setId(record.id)
    dormancyForm.setFieldsValue({
      stagnantPeriod: record.stagnantPeriod,
    })
  }

  const onDormancyFinish = (values: any) => {
    const params = {
      ...values,
      id: id,
    }
    setStashDormancy.run(params, () => {
      setDormancyVisible(false)
      fetchList()
    })
  }

  // 表格操作
  const onAction = (code: string, record: typeof stashClassifyTree[0]) => {
    switch (code) {
      case 'edit':
        onEdit(record)
        break
      case 'delete':
        onDelete(record)
        break
      case 'dormancy':
        onDormancy(record)
        break
      default:
        break
    }
  }

  // 表格配置
  const [columns] = useColumn({
    _columns,
    actions: ['add', 'edit', 'delete', 'dormancy'],
    fixed: 'right',
    width: 220,
    onClick: onAction,
    renderCustom: {
      add: (record: typeof stashClassifyTree[0]) => {
        return [
          <a key={1} onClick={() => onAdd('sibling', record)}>新增同级</a>,
          <a key={2} onClick={() => onAdd('children', record)}>新增下级</a>,
        ]
      },
      delete: (record: typeof stashClassifyTree[0]) => {
        if (record.isDefault === 0) {
          return null
        }
        return <a>删除</a>
      },
    },
    deleteTip: (record) => {
      console.log(record)
      return `确认删除${record.classificationName}吗?`
    },
  })

  const onFinish = (values: any) => {
    if (!currentRow) {
      return
    }
    if (values.id) {
      // 编辑
      editStashClassify.run(
        {
          id: currentRow.id,
          classificationName: values.classificationName,
        },
        () => {
          setShowAdd(false)
          fetchList()
        },
      )
      return
    }
    //新增
    const params = {
      ...values,
      level: values.addLevel === 'sibling' ? currentRow.level : currentRow.level + 1, //添加下一集level+1
      parentId:
        values.addLevel === 'sibling'
          ? currentRow.parentId || 0 //添加同级parentId为当前parentId
          : currentRow.id, //添加下一级parentId为当前id
      parentName:
        values.addLevel === 'sibling'
          ? currentRow.parentName || null
          : currentRow.classificationName,
      addLevel: undefined,
    }
    addStashClassify.run(params, () => {
      setShowAdd(false)
      fetchList()
    })
  }

  const [expandedRowKeys, setExpandedRowKeys] = useState<number[]>([])
  // 是否全部展开
  const [isExpandAll, setIsExpandAll] = useState(true)

  const getAllKeys = useCallback(() => {
    const keys: number[] = []
    const getKeys = (data: typeof stashClassifyTree) => {
      data.forEach((item) => {
        keys.push(item.id)
        if (item.children) {
          getKeys(item.children)
        }
      })
    }
    getKeys(stashClassifyTree)
    return keys
  }, [stashClassifyTree])

  useEffect(() => {
    if (isExpandAll) {
      setExpandedRowKeys(getAllKeys())
    } else {
      setExpandedRowKeys([])
    }
  }, [stashClassifyTree, getAllKeys, isExpandAll])

  const onExpandAll = () => {
    setIsExpandAll((pre) => !pre)
  }

  return (
    <>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['import']}
            render={{
              import: <Import module="facilityStashClassify" onSuccess={fetchList} />,
            }}
          />
        }
      >
        <Button onClick={onExpandAll}>
          一键{`${expandedRowKeys.length > 0 ? '收起' : '展开'}`}
        </Button>
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={stashClassifyTree}
        pagination={false}
        scrollY="calc(100vh - 400px)"
        expandable={{
          expandedRowKeys,
          onExpandedRowsChange: setExpandedRowKeys as any,
        }}
        loading={loading}
      />
      <AddClassify
        visible={showAdd}
        onCancel={() => setShowAdd(false)}
        addLevel={addLevel}
        form={addForm}
        id={id}
        onFinish={onFinish}
        confirmLoading={addStashClassify.loading || editStashClassify.loading}
      />

      <DormancySet
        visible={dormancyVisible}
        onCancel={() => setDormancyVisible(false)}
        form={dormancyForm}
        id={id}
        onFinish={onDormancyFinish}
        confirmLoading={setStashDormancy.loading}
      />
    </>
  )
}
export default StashClassify
