/*
 * @Author: linqibin
 * @Date: 2023-12-01 10:20:56
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-02 17:10:09
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import {
  Button,
  ButtonSeries,
  Form,
  FuncButton,
  Modal,
  NewTitle,
  Query,
  Select,
  Table,
  Text,
} from '@/components'
import { useApi, useColumn } from '@/hooks'
import { useEffect, useReducer, useState } from 'react'
import { _columns } from './const'
import { Input } from 'antd'
import { Regs } from '@/utils/check'
import Main from '@/layouts/main'
import { useTranslation } from 'react-i18next'
const ProjectArea: React.FC = () => {
  const { t } = useTranslation('platform')
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  const { useProjectAreaApi } = useApi('ProjectArea')
  const {
    getProjectAreaPages,
    projectAreaPages,
    loading,
    total,
    addProjectArea,
    editProjectArea,
    deleteProjectArea,
  } = useProjectAreaApi()
  const [searchForm] = Form.useForm()
  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }
  useEffect(() => {
    getProjectAreaPages({
      ...queryParams,
      ...page,
    })
  }, [getProjectAreaPages, page, queryParams])
  const [visible, setVisible] = useState(false)
  const [id, setId] = useState<number>()
  const [form] = Form.useForm()
  const onAdd = () => {
    setVisible(true)
    setId(undefined)
  }
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  const onFinish = (values: any) => {
    console.log(values)
    if (id) {
      editProjectArea.run(
        {
          id,
          ...values,
        },
        () => {
          setVisible(false)
          getQueryParams()
        },
      )
    } else {
      addProjectArea.run(values, () => {
        setVisible(false)
        setPage((p) => ({
          ...p,
          pageNum: 1,
        }))
      })
    }
  }
  const onEdit = (record: (typeof projectAreaPages)[0]) => {
    setVisible(true)
    setId(record.id)
    form.setFieldsValue(record)
  }
  const onDelete = (record: (typeof projectAreaPages)[0]) => {
    console.log(record)
    deleteProjectArea(
      {
        id: record.id,
      },
      () => {
        if (page.pageNum > 1 && projectAreaPages.length === 1) {
          setPage((p) => ({
            ...p,
            pageNum: p.pageNum - 1,
          }))
        } else {
          getQueryParams()
        }
      },
    )
  }
  const onActions = (type: string, record: (typeof projectAreaPages)[0]) => {
    if (type === 'edit') {
      onEdit(record)
    } else if (type === 'delete') {
      onDelete(record)
    }
  }
  const [columns] = useColumn({
    _columns,
    actions: ['edit', 'delete'],
    fixed: 'right',
    onClick: onActions,
    width: 120,
  })
  return (
    <Main>
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={onAdd} />}>
        <Form layoutMode="inline" form={searchForm}>
          <Form.Item name="projectId">
            <Select
              style={{
                width: 220,
              }}
              showSearch
              allowClear
              optionFilterProp="label"
              placeholder={t('$选择项目$')}
              options={projectOptions}
            />
          </Form.Item>
          <Form.Item name="searchKey">
            <Query
              placeholder={t('$输入区域名称/区域编号搜索$')}
              style={{
                width: 280,
              }}
            />
          </Form.Item>
        </Form>
        <ButtonSeries>
          <Button type="primary" icon="search" onClick={onSearch}>
            {t('$搜索$')}
          </Button>
        </ButtonSeries>
      </NewTitle>
      <Table
        order
        rowKey="areaCode"
        columns={columns}
        dataSource={projectAreaPages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
      <Modal
        title={!id ? t('$新增$') : t('$编辑$')}
        open={visible}
        onCancel={() => setVisible(false)}
        onOk={() => form.submit()}
        confirmLoading={addProjectArea.loading || editProjectArea.loading}
      >
        <Form
          form={form}
          onFinish={onFinish}
          layout={{
            labelCol: {
              span: 7,
            },
            wrapperCol: {
              span: 14,
            },
          }}
        >
          <Form.Item
            label={t('$项目名称$')}
            name="projectId"
            rules={[
              {
                required: true,
              },
            ]}
            style={{
              display: id ? 'none' : 'block',
            }}
          >
            <Select
              options={projectOptions}
              placeholder={t('$请选择项目$')}
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>
          {!!id && (
            <Form.Item
              label={t('$项目名称$')}
              name="projectName"
              rules={[
                {
                  required: true,
                },
              ]}
            >
              <Text
                style={{
                  paddingLeft: 10,
                }}
              />
            </Form.Item>
          )}
          <Form.Item
            label={t('$项目区域名称$')}
            name="areaName"
            rules={[
              {
                required: true,
              },
            ]}
          >
            <Input maxLength={20} placeholder={t('$请输入项目区域名称$')} showCount />
          </Form.Item>
          <Form.Item
            label={t('$项目区域编号$')}
            name="areaCode"
            rules={[
              {
                required: true,
              },
              {
                pattern: Regs.en_Num,
                message: t('$请输入英文字母、下划线或数字$'),
              },
            ]}
          >
            {!id ? (
              <Input maxLength={20} placeholder={t('$请输入项目区域编号$')} showCount />
            ) : (
              <Text
                style={{
                  paddingLeft: 10,
                }}
              />
            )}
          </Form.Item>
        </Form>
      </Modal>
    </Main>
  )
}
export default ProjectArea
