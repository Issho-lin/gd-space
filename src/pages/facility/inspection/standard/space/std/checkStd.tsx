import { FuncButton, NewTitle, Button, Form, Table } from '@/components'
import SearchForm from './search'
import { useCallback, useEffect, useReducer, useState } from 'react'
import { useApi, useColumn, useResize } from '@/hooks'
import CreateStd from './createStd'
import { Image } from 'antd'
import type { InspectionStd } from '@/api/facility'
interface IProps {
  projectOptions: OptionsType[]
  loadData: (options: any) => void
  options: any[]
}
const CheckStd: React.FC<IProps> = ({ projectOptions, options, loadData }) => {
  const [size] = useResize()
  const [filterForm] = Form.useForm()
  const [editForm] = Form.useForm()
  const [showModal, setShowModal] = useState(false)
  const [id, setId] = useState<number>()
  const [imagePath, setImagePath] = useState<string>('')
  const [images, setImages] = useState<string[]>([])
  const [title, setTitle] = useState<string>('')
  const [defaultId, setDefaultId] = useState<number>()
  const [categoryId, setCategoryId] = useState<number[]>()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [filters, updateFilters] = useReducer(() => {
    return filterForm.getFieldsValue()
  }, {})
  const {
    InspectionStd: { useInspectionStdApi },
  } = useApi('Facility')
  const {
    total,
    loading,
    inspectionStdPages,
    fetchInspectionStdPages,
    deleteInspectionStd,
    createInspectionStd,
    updateInspectionStd,
    queryInspectionStd,
  } = useInspectionStdApi()
  // 获取列表
  const fetchList = useCallback(async () => {
    return await fetchInspectionStdPages({
      ...page,
      ...filters,
      inspType: 2,
      categoryId: filters.categoryId?.[filters.categoryId.length - 1],
    })
  }, [fetchInspectionStdPages, filters, page])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  // 条件查询
  const onSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])
  // 新增
  const handleAdd = () => {
    setShowModal(true)
    setId(undefined)
    setTitle('新增空间检查标准')
  }
  // 编辑OR详情
  const handleEdit = useCallback(
    (record) => {
      function getclassId(target: any, cache: number[] = []) {
        cache.push(target.id)
        if (target.hasChild) {
          getclassId(target.children[0], cache)
        }
      }
      queryInspectionStd(record.id, (data) => {
        const res: number[] = []
        if (data.classificationList) {
          getclassId(data.classificationList?.[0], res)
        }
        setShowModal(true)
        setId(data.id)
        setImagePath(data.imagePath)
        setDefaultId(data.projectId)
        setCategoryId([...res])
        setImages(
          data?.images
            ? JSON.parse(data.images).map((item: string) => `${record.imagePath + item}`)
            : '',
        )
        editForm.setFieldsValue({
          ...data,
          categoryId: res,
          images: data?.images ? JSON.parse(data.images) : '',
        })
      })
    },
    [editForm, queryInspectionStd],
  )
  // 删除
  const handleDelete = useCallback(
    (record) => {
      deleteInspectionStd(
        {
          id: record.id,
        },
        () => {
          if (inspectionStdPages.length === 1 && page.pageNum > 1) {
            setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
          } else {
            updateFilters()
          }
        },
      )
    },
    [inspectionStdPages.length, deleteInspectionStd, page.pageNum],
  )
  // 表格操作
  const handleTableAction = useCallback(
    (type, record) => {
      switch (type) {
        case 'edit':
          handleEdit(record)
          setTitle('编辑空间检查标准')
          break
        case 'delete':
          handleDelete(record)
          break
        case 'overview':
          handleEdit(record)
          setTitle('查看空间检查标准')
          break
        default:
          break
      }
    },
    [handleDelete, handleEdit],
  )
  const _columns = [
    {
      key: 'projectName',
      title: '项目名称',
      ellipsis: true,
      width: 140,
    },
    {
      key: 'categoryName',
      title: '空间类型',
      ellipsis: true,
      width: 140,
    },
    {
      key: 'stdDetail',
      title: '标准详情',
      ellipsis: true,
      width: 140,
    },
    {
      key: 'images',
      title: '图片',
      ellipsis: true,
      width: 140,
      render: (source: string, record: InspectionStd.ResInspectionStdPages) => {
        const imagesUrl = JSON.parse(source) as string[]
        if (!imagesUrl.length) return null
        return (
          <Image.PreviewGroup>
            {imagesUrl.map((url) => (
              <Image width={80} key={url} src={record.imagePath + url} />
            ))}
          </Image.PreviewGroup>
        )
      },
    },
  ]
  // 配置表格操作项
  const [columns] = useColumn({
    _columns: _columns,
    width: size < 1800 ? 110 : 85,
    actions: ['overview', 'edit', 'delete'],
    onClick: handleTableAction,
    fixed: 'right',
    deleteTip: (record: any) => `确认删除【${record.categoryName}】吗？`,
  })
  // 新增编辑表单提交
  const onFinish = useCallback(
    (values) => {
      const params = {
        ...values,
        id,
        inspType: 2,
      }
      console.log('createOrUpdate 设备检查标准', params)
      if (id) {
        updateInspectionStd.run(params, () => {
          updateFilters()
          setTitle('')
          setShowModal(false)
          setDefaultId(undefined)
          editForm.resetFields()
        })
      } else {
        createInspectionStd.run(params, () => {
          updateFilters()
          setTitle('')
          setShowModal(false)
          editForm.resetFields()
        })
      }
    },
    [id, updateInspectionStd, createInspectionStd, editForm],
  )
  return (
    <>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={handleAdd}>
                  新增空间检查标准
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm
          form={filterForm}
          onSearch={onSearch}
          placeholder="请输入标准详情"
          projectOptions={projectOptions}
          loadData={loadData}
          options={options}
        />
      </NewTitle>
      <CreateStd
        title={title}
        form={editForm}
        visible={showModal}
        onFinish={onFinish}
        projectOptions={projectOptions}
        imagePath={imagePath}
        images={images}
        defaultId={defaultId}
        categoryId={categoryId}
        onCancel={() => {
          setTitle('')
          setDefaultId(undefined)
          setShowModal(false)
          editForm.resetFields()
        }}
        onOk={() => {
          editForm.submit()
        }}
        confirmLoading={createInspectionStd.loading || updateInspectionStd.loading}
      />
      <Table
        rowKey={'id'}
        columns={columns}
        dataSource={inspectionStdPages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        scrollX={1300}
        loading={loading}
      />
    </>
  )
}
export default CheckStd
