/*
 * @Author: linqibin
 * @Date: 2021-12-06 14:09:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-28 17:07:30
 * @Description: 项目设置-表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Form, Select, Input, TreeSelect, Col, Row, Cascader } from 'antd'
import { Button, Query, Modal, NewTitle, UploadPicture, RichEditor } from '@/components'
import type { FormInstance } from 'antd/lib/form'
import styles from './form.module.less'
import { useTranslation } from 'react-i18next'
import { useApi } from '@hooks'
export const FilterForm: React.FC<{
  onFinish?: (values: any) => void
  regionTree: any[]
  children?: React.ReactNode
  projectTypeOp: any[]
}> = ({ onFinish, regionTree, children, projectTypeOp }) => {
  const { t } = useTranslation('platform')
  const [form] = Form.useForm()
  const [provinceId, setProvinceId] = useState<number>()
  const [citys, setCitys] = useState<any[]>([])
  const handleAreaSelect = useCallback(
    (value, option) => {
      setProvinceId(value)
      form.setFieldsValue({
        city: undefined,
      })
      if (option) {
        setCitys(option?.node?.children)
      }
    },
    [form],
  )
  const onFilterFinish = useCallback(() => {
    const values = form.getFieldsValue()
    onFinish?.(values)
  }, [form, onFinish])
  return (
    <NewTitle renderOperate={<>{children}</>}>
      <Form layout="inline" form={form}>
        <Form.Item name="projectType">
          <Select
            style={{
              width: 160,
            }}
            placeholder={t('$请选择项目类型$')}
            allowClear
            options={projectTypeOp}
          />
        </Form.Item>
        {/* <Form.Item name="province">
          <Select
            style={{
              width: 140,
            }}
            placeholder={t('$请选择省份$')}
            onChange={handleAreaSelect}
            allowClear
          >
            {regionTree.map((item) => {
              return (
                <Select.Option key={item.id} value={item.title} node={item}>
                  {item.title}
                </Select.Option>
              )
            })}
          </Select>
         </Form.Item>
         {!!provinceId && !!citys && (
          <Form.Item name="city">
            <Select
              style={{
                width: 140,
              }}
              placeholder={t('$请选择城市$')}
              allowClear
            >
              {citys.map((item) => {
                return (
                  <Select.Option key={item.id} value={item.title} node={item}>
                    {item.title}
                  </Select.Option>
                )
              })}
            </Select>
          </Form.Item>
         )} */}
        <Form.Item name="searchKey">
          <Query
            placeholder={t('$输入项目编码、名称$')}
            style={{
              width: '100%',
            }}
          />
        </Form.Item>
        <Form.Item>
          <Button icon="search" type="primary" onClick={onFilterFinish}>
            {t('$查询$')}
          </Button>
        </Form.Item>
      </Form>
      {/* {children} */}
    </NewTitle>
  )
}
export const OperateForm: React.FC<{
  form?: FormInstance
  onFinish?: (values: any) => void
  orgTree: any[]
  regionTree: any[]
  onSelectLngLat?: () => void
  projectId?: number
  onOk?: () => void
  onCancel?: () => void
  showModal: boolean
  confirmLoading: boolean
  isView: boolean
  imagePath?: string
  projectTypeOp: any[]
}> = ({
  form,
  onFinish,
  orgTree,
  regionTree,
  onSelectLngLat,
  projectId,
  showModal,
  onOk,
  onCancel,
  confirmLoading,
  isView,
  imagePath,
  projectTypeOp,
}) => {
  const { useFetchConstantsApi } = useApi('Common')
  const { constants, fetchConstants } = useFetchConstantsApi()
  useEffect(() => {
    fetchConstants({
      constantsType: 'project.business.type',
    })
  }, [fetchConstants])
  const projectBusinessTypeOp = useMemo(() => {
    return constants?.map((item) => {
      return {
        name: item.name,
        value: item.code,
      }
    })
  }, [constants])
  const { t } = useTranslation('platform')
  const [region, setRegion] = useState<
    {
      key: number
      title: string
    }[]
  >([])
  const handleFinish = useCallback(
    (values) => {
      console.log(values)
      const [province, city, district] = region
      onFinish?.({
        ...values,
        provinceCode: province?.key,
        province: province?.title,
        cityCode: city?.key,
        city: city?.title,
        district_code: district?.key,
        district: district?.title,
        longitude: values.gnote?.split(',')?.[0],
        latitude: values.gnote?.split(',')?.[1],
        region: undefined,
        projectImg: values.projectImg?.[0] ?? '',
        projectBusinessTypeValue: JSON.stringify(
          values.projectBusinessTypeValue?.map((item) => {
            return {
              value: item,
              name: projectBusinessTypeOp?.filter((j) => j.value === item)?.[0]?.name,
            }
          }),
        ),
      })
    },
    [onFinish, projectBusinessTypeOp, region],
  )
  const onChangeRegion = useCallback(
    (_e, item) => {
      setRegion(item)
      form?.setFieldsValue({
        ...form?.getFieldsValue(true),
        gnote: '',
        street: '',
      })
    },
    [form],
  )
  useEffect(() => {
    if (showModal) {
      const info = form?.getFieldValue('regionInfo')
      setRegion(info)
    }
  }, [form, showModal])
  return (
    <Modal
      open={showModal}
      width={740}
      title={`${isView ? t('$查看$') : projectId ? t('$编辑$') : t('$新增$')}${t('$项目信息$')}`}
      onOk={onOk}
      onCancel={onCancel}
      confirmLoading={confirmLoading}
      footer={
        isView ? (
          <Button onClick={onCancel}>{t('$返回$')}</Button>
        ) : (
          <Row justify="center">
            <Button
              style={{
                padding: '10px 50px',
                marginLeft: 0,
              }}
              onClick={onCancel}
            >
              {t('$取消$')}
            </Button>
            <Button
              type="primary"
              style={{
                padding: '10px 50px',
                marginLeft: 12,
              }}
              onClick={onOk}
              loading={confirmLoading}
            >
              {t('$确定$')}
            </Button>
          </Row>
        )
      }
    >
      <div className={styles['operate-form']}>
        <Form
          form={form}
          // layout="inline"
          labelCol={{
            span: 8,
          }}
          wrapperCol={{
            span: 16,
          }}
          onFinish={handleFinish}
          disabled={isView}
        >
          <Row>
            <Col span={12}>
              <Form.Item
                name="projectName"
                label={t('$项目名称$')}
                rules={[
                  {
                    required: true,
                  },
                ]}
              >
                <Input
                  style={{
                    width: '88%',
                  }}
                  placeholder={t('$请输入项目名称$')}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="projectCode"
                label={t('$项目编号$')}
                rules={[
                  {
                    required: false,
                  },
                ]}
              >
                <Input
                  style={{
                    width: '88%',
                  }}
                  placeholder={t('$请输入项目编号$')}
                  disabled={!!projectId}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="projectType"
                label={t('$项目类型$')}
                rules={[
                  {
                    required: true,
                  },
                ]}
              >
                <Select
                  style={{
                    width: '88%',
                  }}
                  placeholder={t('$请选择项目类型$')}
                  allowClear
                  options={projectTypeOp}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="orgId"
                label={t('$关联机构$')}
                rules={[
                  {
                    required: true,
                    message: t('$请选择关联机构$'),
                  },
                ]}
              >
                <TreeSelect
                  treeData={orgTree}
                  style={{
                    width: '88%',
                  }}
                  allowClear
                  placeholder={t('$请选择关联机构$')}
                  popupMatchSelectWidth={false}
                  dropdownStyle={{
                    paddingRight: 10,
                  }}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="managerName" label={t('$项目管理员$')}>
                <Input
                  style={{
                    width: '88%',
                  }}
                  placeholder={t('$请输入项目管理员$')}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="telephone"
                label={t('$联系电话$')}
                rules={[
                  {
                    required: false,
                  },
                ]}
              >
                <Input
                  style={{
                    width: '88%',
                  }}
                  placeholder={t('$请输入项目联系电话$')}
                />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                label={t('$项目地址$')}
                required
                labelCol={{
                  span: 4,
                }}
                wrapperCol={{
                  span: 20,
                }}
              >
                <Form.Item
                  name="region"
                  noStyle
                  rules={[
                    {
                      required: true,
                      message: t('$请选择省市区$'),
                    },
                  ]}
                >
                  <Cascader
                    fieldNames={{
                      label: 'title',
                      value: 'title',
                      children: 'children',
                    }}
                    options={regionTree}
                    onChange={onChangeRegion}
                    placeholder={t('$请选择项目省市区$')}
                    allowClear={false}
                    style={{
                      width: 200,
                      marginRight: 10,
                    }}
                  />
                </Form.Item>
                <Form.Item
                  name="street"
                  noStyle
                  rules={[
                    {
                      required: true,
                      message: t('$请输入详细地址$'),
                    },
                  ]}
                >
                  <Input
                    placeholder={t('$请输入详细地址$')}
                    style={{
                      width: 'calc(95% - 210px)',
                    }}
                  />
                </Form.Item>
              </Form.Item>
            </Col>
            {/* <Col span={24}>
              <Form.Item label="地区" labelCol={{ span: 4 }} wrapperCol={{ span: 20 }} required>
                <Form.Item
                  name="province"
                  noStyle
                  rules={[{ required: true, message: '请选择省份' }]}
                >
                  <Select
                    style={{ width: '30%', marginRight: '2.5%' }}
                    placeholder="请选择省份"
                    onChange={(_value, option: any) => {
                      if (option) {
                        setCitys(option?.node?.children)
                        setProvinceCode(option.key)
                        form?.setFieldsValue({
                          city: undefined,
                          district: undefined,
                        })
                      }
                    }}
                  >
                    {regionTree?.map((item) => {
                      if (!item.status) {
                        return null
                      }
                      return (
                        <Select.Option key={item.id} value={item.title} node={item}>
                          {item.title}
                        </Select.Option>
                      )
                    })}
                  </Select>
                </Form.Item>
                <Form.Item name="city" noStyle>
                  <Select
                    style={{ width: '30%', marginRight: '2.5%' }}
                    placeholder="请选择城市"
                    allowClear
                    onChange={(_value, option: any) => {
                      if (option) {
                        setAreas(option?.node?.children)
                        setCityCode(option.key)
                        form?.setFieldsValue({
                          district: undefined,
                        })
                      }
                    }}
                  >
                    {citys?.map((item) => {
                      if (!item.status) {
                        return null
                      }
                      return (
                        <Select.Option key={item.id} value={item.title} node={item}>
                          {item.title}
                        </Select.Option>
                      )
                    })}
                  </Select>
                </Form.Item>
                <Form.Item name="district" noStyle>
                  <Select
                    style={{ width: '30%' }}
                    placeholder="请选择地区"
                    allowClear
                    onChange={(_value, option: any) => {
                      if (option) {
                        setDistrictCode(option.key)
                      }
                    }}
                  >
                    {areas?.map((item) => {
                      if (!item.status) {
                        return null
                      }
                      return (
                        <Select.Option key={item.id} value={item.title} node={item}>
                          {item.title}
                        </Select.Option>
                      )
                    })}
                  </Select>
                </Form.Item>
              </Form.Item>
             </Col> */}
            <Col span={12}>
              <Form.Item
                name="gnote"
                label={t('$坐标$')}
                rules={[
                  {
                    required: true,
                    message: t('$请选择坐标$'),
                  },
                ]}
              >
                <Input
                  style={{
                    width: '88%',
                  }}
                  placeholder={t('$请选择坐标$')}
                  onClick={onSelectLngLat}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="projectArea" label={t('$项目面积$')}>
                <Input
                  style={{
                    width: '88%',
                  }}
                  placeholder={t('$请输入项目面积$')}
                  addonAfter="m²"
                />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="projectImg"
                label={t('$项目图片$')}
                labelCol={{
                  span: 4,
                }}
                wrapperCol={{
                  span: 20,
                }}
              >
                <UploadPicture
                  maxCount={1}
                  imagePath={imagePath}
                  accept="image/jpeg,image/jpg,image/png,image/bmp"
                />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="remarks"
                label={t('$项目介绍$')}
                labelCol={{
                  span: 4,
                }}
                wrapperCol={{
                  span: 20,
                }}
              >
                <Input.TextArea maxLength={300} />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="projectDetail"
                label={t('$项目详情$')}
                labelCol={{
                  span: 4,
                }}
                wrapperCol={{
                  span: 20,
                }}
              >
                {showModal && <RichEditor excludeKeys={['insertTable']} readOnly={isView} />}
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="projectBusinessTypeValue"
                label={t('$周边配套$')}
                rules={[
                  {
                    required: false,
                  },
                ]}
                labelCol={{
                  span: 4,
                }}
                wrapperCol={{
                  span: 20,
                }}
              >
                <Select
                  style={{
                    width: '100%',
                  }}
                  placeholder={t('$请选择周边配套$')}
                  mode="multiple"
                  fieldNames={{
                    label: 'name',
                    value: 'value',
                  }}
                  options={projectBusinessTypeOp}
                />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </div>
    </Modal>
  )
}
