import Main from '@/layouts/main'
import { Card, Col, Row, Spin, Image, Pagination, Form, Divider } from 'antd'
import { Button, ButtonSeries, Empty, FuncButton, Icon, NewTitle, Select } from '@components'
import styles from './index.module.less'
import { useProjectStore } from '@store/projects'
import { useEffect, useReducer, useState } from 'react'
import ConfigModal from './config'
import { useApi } from '@hooks'
import { IOC_TYPE_MAP } from './const'
import { useUserStore } from '@store/user'

const ProjectIocConfig: React.FC = () => {
  const { useProjectIocApi } = useApi('ProjectIoc')
  const {
    getProjectIocConfigPages,
    total,
    records,
    loading,
    saveProjectIocConfig,
    saveLoading,
    updateProjectIocConfig,
    updateLoading,
  } = useProjectIocApi()

  const projectList = useProjectStore((state) => state.projectList)

  const imagePath = useUserStore((state) => state.imagePath)

  const [searchForm] = Form.useForm()
  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})
  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })

  const onSearch = () => {
    setPage((p) => ({ ...p, pageNum: 1 }))
    getQueryParams()
  }

  const onReset = () => {
    searchForm.resetFields()
    onSearch()
  }

  useEffect(() => {
    getProjectIocConfigPages({
      ...page,
      ...queryParams,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, queryParams])

  const [showModal, setShowModal] = useState(false)
  const [isEdit, setIsEdit] = useState(false)
  const [form] = Form.useForm()

  const onAdd = () => {
    setShowModal(true)
    setIsEdit(false)
  }

  const onEdit = (record: (typeof records)[0]) => {
    setIsEdit(true)
    setShowModal(true)
    form.setFieldsValue({
      projectId: record.projectId,
      iocType: record.iocType,
      picType: record.picType,
    })
    if (record.picType === 1) {
      form.setFieldValue('picUrl', [record.iocUrl])
    } else {
      form.setFieldValue('modelUrl', record.iocUrl)
    }
  }

  const onFinish = (values: any) => {
    const params = {
      projectId: values.projectId,
      iocType: values.iocType,
      picType: values.picType,
      iocUrl: values.picType === 1 ? values.picUrl[0] : values.modelUrl,
    }
    if (isEdit) {
      updateProjectIocConfig(params).then(() => {
        setPage((p) => ({ ...p }))
        setShowModal(false)
      })
      return
    }
    saveProjectIocConfig(params).then(() => {
      setPage((p) => ({ ...p, pageNum: 1 }))
      setShowModal(false)
    })
  }
  return (
    <Main>
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={onAdd} />}>
        <Form form={searchForm} layout="inline">
          <Form.Item name="projectId">
            <Select style={{ width: 280 }} placeholder="选择项目" options={projectList} />
          </Form.Item>
          <ButtonSeries>
            <Button type="primary" icon="search" onClick={onSearch}>
              搜索
            </Button>
            <Button onClick={onReset}>重置</Button>
          </ButtonSeries>
        </Form>
      </NewTitle>
      <Divider style={{ marginTop: 0 }} />
      <Spin spinning={loading}>
        <Row gutter={[16, 16]}>
          {records?.length ? (
            <>
              {records?.map((item) => (
                <Col span={6} key={item.id}>
                  <Card
                    size="small"
                    title={<div className={styles.title}>{IOC_TYPE_MAP.get(item.iocType)}</div>}
                    bodyStyle={{ height: '180px', textAlign: 'center' }}
                    actions={[
                      <Row
                        key="tool"
                        justify="space-between"
                        style={{ textAlign: 'left', padding: '0 20px', color: '' }}
                      >
                        <span>{item.projectName}</span>
                        <Icon name="edit" color="#2f73e6" size={16} onClick={() => onEdit(item)} />
                      </Row>,
                    ]}
                    className={styles['card-color']}
                  >
                    <Image
                      style={{ cursor: 'pointer' }}
                      className={styles['card-image']}
                      height={156}
                      // preview={{
                      //   visible: false,
                      //   // onVisibleChange: () => {
                      //   //   onPreview?.(item)
                      //   // },
                      // }}
                      src={
                        item.picType === 1
                          ? imagePath + item.iocUrl
                          : `${item.iocUrl.replace('/index.html', '')}/preview.png`
                      }
                      fallback="data:image/png;base64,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"
                    />
                  </Card>
                </Col>
              ))}
            </>
          ) : (
            <Empty style={{ paddingTop: 60 }} />
          )}
        </Row>
      </Spin>
      <Row justify={'end'} style={{ marginTop: '40px' }}>
        <Pagination
          showTotal={(t) => `共 ${t} 个`}
          pageSize={page.pageSize}
          current={page.pageNum}
          total={total}
          showSizeChanger={true}
          pageSizeOptions={[10, 20, 50]}
          onChange={(p, pageSize) => setPage({ pageNum: p, pageSize: pageSize })}
        />
      </Row>
      <ConfigModal
        form={form}
        visible={showModal}
        isEdit={isEdit}
        onCancel={() => setShowModal(false)}
        onFinish={onFinish}
        confirmLoading={saveLoading || updateLoading}
      />
    </Main>
  )
}
export default ProjectIocConfig
