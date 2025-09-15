/*
 * @Author: linqibin
 * @Date: 2023-08-04 15:58:54
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-21 17:29:19
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, SubTitle } from '@/components'
import Layout from '@/layouts/detail'
import { Col, Divider, Input, Row, TreeSelect, Radio, Cascader, message } from 'antd'
import { useEffect, useMemo, useRef, useState } from 'react'
import Vditor from 'vditor'
import 'vditor/dist/index.css'
import { getAuthorization } from '@/utils/tool'
import host from '@/api/host'
import { useApi, useLocation } from '@/hooks'
import AddDevice from './addDevice'
import { uploadMediaUrl } from '@/api/facility/knowledgeBase/repo'
import { useNavigate } from 'react-router-dom'
import type { KnowledgeBaseRepoType } from '@/api/facility/knowledgeBase/category'
import { useStyleStore } from '@store/style'

function reconcileTree(data: any[]): any {
  return data?.map((item) => ({
    ...item,
    disabled: item.children?.length > 0,
    children: reconcileTree(item.children),
  }))
}

interface IP {
  repoType: `${KnowledgeBaseRepoType}`
}

const CreateDeviceKnowledgeBase: React.FC<IP> = ({ repoType }) => {
  const { query } = useLocation()
  const navigate = useNavigate()

  const {
    KnowledgeBaseCategory: { useKnowledgeBaseCategoryApi },
    KnowledgeBaseRepo: { useModifyKnowledgeBaseRepoApi, useKnowledgeBaseRepoDetailApi },
    AssetClassify: { useAssetClassifyApi },
  } = useApi('Facility')

  const { getKnowledgeBaseCategoryTree, knowledgeBaseCategoryTree } = useKnowledgeBaseCategoryApi()
  const { addKnowledgeBase, editKnowledgeBase } = useModifyKnowledgeBaseRepoApi()
  const { getKnowledgeBaseDetail, KnowledgeBaseDetail } = useKnowledgeBaseRepoDetailApi()

  const { getAssetClassifyTree, assetClassifyOptions } = useAssetClassifyApi()

  const [form] = Form.useForm()

  const [relDeviceProduct, setRelDeviceProduct] = useState(0)

  const [classifyList, setClassifyList] = useState<any[]>([])

  useEffect(() => {
    getKnowledgeBaseCategoryTree({
      repoType,
    })
  }, [getKnowledgeBaseCategoryTree, repoType])

  useEffect(() => {
    getAssetClassifyTree({})
  }, [getAssetClassifyTree])

  const vditor = useRef<Vditor>()

  const theme = useStyleStore((state) => state.theme)

  useEffect(() => {
    if (theme === 'light') {
      vditor.current?.setTheme('classic', 'light')
    } else {
      vditor.current?.setTheme('dark', 'dark')
    }
  }, [theme])

  useEffect(() => {
    if (vditor.current) {
      return
    }
    vditor.current = new Vditor('vditor', {
      width: '100%',
      height: 500,
      outline: {
        enable: true,
        position: 'right',
      },
      upload: {
        url: host.env + uploadMediaUrl,
        headers: getAuthorization()?.Authorization as any,
        fieldName: 'file',
        success: (_editor, msg) => {
          const url = JSON.parse(msg).data
          vditor.current?.insertValue(`![${'图片'}](${url})`)
        },
      },
      after: () => {
        if (KnowledgeBaseDetail?.content) {
          vditor.current?.setValue(KnowledgeBaseDetail.content)
        }
      },
      theme: theme === 'light' ? 'classic' : 'dark',
      preview: { theme: { current: theme } },
      // cdn: location.origin,
      // preview: {
      //   theme: {
      //     path: location.origin + '/dist/css/content-theme',
      //     current: 'light'
      //   }
      // },
      // hint: {
      //   parse: false
      // }
    })
  }, [KnowledgeBaseDetail?.content, theme])

  useEffect(() => {
    ;(async () => {
      if (!query?.id) {
        return
      }
      const res = await getKnowledgeBaseDetail({
        id: +query.id,
      })
      if (!res) {
        return
      }
      console.log(res)
      form.setFieldsValue({
        title: res.title,
        catagoryId: res.catagoryId,
        relDeviceProduct: res.relDeviceProduct,
      })
      setRelDeviceProduct(res.relDeviceProduct)
      if (res.relDeviceProduct === 1) {
        form.setFieldsValue({
          deviceProductList1: res.deviceProductList.map((item) => ({
            id: item.deviceProductId,
            deviceName: item.deviceProductName,
          })),
        })
      } else if (res.relDeviceProduct === 2) {
        form.setFieldsValue({
          deviceProductList2: res.deviceProductList.map((item) =>
            item.productPath?.split?.(',')?.map((i) => +i),
          ),
        })
      }
    })()
  }, [form, getKnowledgeBaseDetail, query.id])

  const onChangeClassify = (v: any, options: any[]) => {
    const list = options.map((item, index) => {
      const { value, label } = item[item.length - 1]
      return {
        deviceProductId: value,
        deviceProductName: label,
        productPath: v[index].join(','),
      }
    })
    setClassifyList(list)
  }

  const onFinish = (value: any) => {
    const content = vditor.current?.getValue()
    if (!content) {
      return message.info('请添加文档内容')
    }
    const params = {
      title: value.title,
      catagoryId: value.catagoryId,
      relDeviceProduct: value.relDeviceProduct ?? 0,
      deviceProductList:
        value.relDeviceProduct === 2
          ? classifyList
          : value.relDeviceProduct === 1
          ? value.deviceProductList1?.map((item: any) => ({
              deviceProductId: item.id,
              deviceProductName: item.deviceName,
            }))
          : [],
      content,
    }
    console.log(params, value)
    if (query?.id) {
      editKnowledgeBase.run(
        {
          ...params,
          id: +query.id,
        },
        () => {
          navigate(-1)
        },
      )
      return
    }
    addKnowledgeBase.run(params, () => {
      navigate(-1)
    })
  }

  const treeData = useMemo(() => {
    return reconcileTree(knowledgeBaseCategoryTree)
  }, [knowledgeBaseCategoryTree])

  return (
    <Layout
      title={!!query?.id ? '编辑' : '新增'}
      mode="submit"
      onSubmit={() => form.submit()}
      confirmLoading={addKnowledgeBase.loading || editKnowledgeBase.loading}
    >
      <Form
        form={form}
        onFinish={onFinish}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 14 } }}
        style={{ paddingTop: 20, paddingBottom: 30, margin: 'auto', maxWidth: 1280 }}
      >
        <SubTitle style={{ fontSize: 15, marginTop: 40, marginBottom: 20 }}>基本信息</SubTitle>
        <Row>
          <Col span={12}>
            <Form.Item
              label="文档标题"
              name="title"
              required
              rules={[
                {
                  validator: (_, value) => {
                    if (!value || !value.trim()) {
                      return Promise.reject(new Error('请输入文档标题'))
                    }
                    return Promise.resolve()
                  },
                },
              ]}
            >
              <Input placeholder="输入文档标题" maxLength={50} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="所属分类"
              name="catagoryId"
              rules={[{ required: true, message: '请选择所属分类' }]}
            >
              <TreeSelect treeData={treeData} fieldNames={{ value: 'id', label: 'name' }} />
            </Form.Item>
          </Col>
          {repoType === 'DEVICE' && (
            <Col span={12}>
              <Form.Item label="关联类型" name="relDeviceProduct">
                <Radio.Group
                  style={{ marginLeft: 10 }}
                  onChange={(e) => setRelDeviceProduct(e.target.value)}
                >
                  <Radio value={2}>按品类</Radio>
                  <Radio value={1}>按设备</Radio>
                </Radio.Group>
              </Form.Item>
            </Col>
          )}
          {relDeviceProduct === 2 && (
            <Col span={12}>
              <Form.Item label="关联品类" name="deviceProductList2">
                <Cascader
                  options={assetClassifyOptions as any}
                  multiple
                  maxTagCount="responsive"
                  placeholder="请选择关联品类"
                  onChange={onChangeClassify}
                  showCheckedStrategy={Cascader.SHOW_CHILD}
                />
              </Form.Item>
            </Col>
          )}
          {relDeviceProduct === 1 && (
            <Col span={24}>
              <Form.Item name="deviceProductList1" wrapperCol={{ span: 24 }} labelCol={{ span: 0 }}>
                <AddDevice />
              </Form.Item>
            </Col>
          )}
        </Row>
        <Divider type="horizontal" />
        <SubTitle style={{ fontSize: 15, marginTop: 40, marginBottom: 20 }}>文档内容</SubTitle>
        <div id="vditor" className="vditor" />
      </Form>
    </Layout>
  )
}
export default CreateDeviceKnowledgeBase
