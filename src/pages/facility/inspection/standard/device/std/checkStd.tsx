import { FuncButton, NewTitle, Button, Form, Table } from '@/components'
import SearchForm from './search'
import type { AssetClassify, InspectionStd } from '@/api/facility'
import { useCallback, useEffect, useReducer, useState } from 'react'
import { useApi, useColumn, useResize } from '@/hooks'
import CreateStd from './createStd'
import { Image } from 'antd'
import type { ResAssetLedgerBaseInfo } from '@/api/facility/asset/ledger'
function reconcileClassify(
  classificationList: ResAssetLedgerBaseInfo['classificationList'],
  ids: number[] = [],
) {
  for (const item of classificationList) {
    ids.push(item.id)
    if (item.children) {
      reconcileClassify(item.children, ids)
    }
  }
}

interface IProps {
  assetClassifyTree: AssetClassify.ResAssetClassifyTree[]
  projectOptions: OptionsType[]
}
const CheckStd: React.FC<IProps> = ({ assetClassifyTree, projectOptions }) => {
  const [size] = useResize()
  const [filterForm] = Form.useForm()
  const [editForm] = Form.useForm()
  const [showModal, setShowModal] = useState(false)
  const [id, setId] = useState<number>()
  const [title, setTitle] = useState<string>('')
  const [images, setImages] = useState<string[]>([])
  const [imagePath, setImagePath] = useState<string>('')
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
    const params = {
      ...page,
      ...filters,
      inspType: 1,
      categoryId: filters.categoryId?.[filters.categoryId.length - 1],
    }
    delete params.productId
    return await fetchInspectionStdPages(params)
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
    setTitle('新增设备检查标准')
  }
  // 编辑OR详情
  const handleEdit = useCallback(
    (record) => {
      queryInspectionStd(record.id, (data) => {
        setShowModal(true)
        setId(data.id)
        setImagePath(data.imagePath)
        const categoryId: number[] = []
        reconcileClassify(data.classificationList ?? [], categoryId)
        setImages(
          data?.images
            ? JSON.parse(data.images).map((item: string) => `${data.imagePath + item}`)
            : '',
        )
        editForm.setFieldsValue({
          ...data,
          categoryId,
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
          setTitle('编辑设备检查标准')
          break
        case 'delete':
          handleDelete(record)
          break
        case 'overview':
          handleEdit(record)
          setTitle('查看设备检查标准')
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
      title: '资产品类',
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
    deleteTip: () => '确认删除【检查标准】吗？',
  })
  // 新增编辑表单提交
  const onFinish = useCallback(
    (values) => {
      const projectName = projectOptions.find((item) => item.value === values.projectId)?.label
      const params = {
        ...values,
        id,
        inspType: 1,
        projectName,
        categoryId: values.categoryId[values.categoryId.length - 1],
      }
      console.log('createOrUpdate 设备检查标准', params)
      if (id) {
        updateInspectionStd.run(params, () => {
          updateFilters()
          setTitle('')
          setShowModal(false)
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
    [id, projectOptions, createInspectionStd, editForm, updateInspectionStd],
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
                  新增设备检查标准
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm
          form={filterForm}
          projectOptions={projectOptions}
          onSearch={onSearch}
          assetClassifyTree={assetClassifyTree}
          placeholder="请输入标准详情"
        />
      </NewTitle>
      <CreateStd
        title={title}
        form={editForm}
        visible={showModal}
        onFinish={onFinish}
        projectOptions={projectOptions}
        assetClassifyTree={assetClassifyTree}
        imagePath={imagePath}
        images={images}
        onCancel={() => {
          setTitle('')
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
