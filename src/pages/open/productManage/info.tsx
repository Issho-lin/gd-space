/*
 * @Author: linqibin
 * @Date: 2022-01-05 12:13:00
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-05 09:14:47
 * @Description: 开放平台-产品管理-产品信息
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react'
import { Icon, Form, Button, Modal } from '@/components'
import { infoFormData } from './const'
import { AddForm } from './form'
import { useApi, useResize } from '@/hooks'
// import { history } from 'umi'
import Context from './context'
import icon4 from '@/assets/img/icon/icon-4.png'
import styles from './info.module.less'
import { useNavigate } from 'react-router-dom'

const Info: React.FC = () => {
  const { useFetchProductCategoryOptionsApi } = useApi('Common')
  const { useProductManageApi } = useApi('ProductManage')
  const { fetchProductCategoryOptions, categoryOptions } = useFetchProductCategoryOptionsApi()
  const { dispatchAddOrUpdateProduct, dispatchReleaseProduct, confirmLoading, releaseLoading } = useProductManageApi()

  const { productDetail, fetchProductDetail, productId } = useContext(Context)

  const navigate = useNavigate()

  const [isEdit, setIsEdit] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [showReleaseModal, setShowReleaseModal] = useState(false)
  const [showProductImage, setShowProductImage] = useState<string>()
  const [categoryId, setCategoryId] = useState<string>()
  const [moduleBrandId, setModuleBrandId] = useState<number>()
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_, forceUpdate] = useReducer((x) => x + 1, 0)

  const [size] = useResize()

  const [form] = Form.useForm()
  const [editForm] = Form.useForm()

  const layout = useMemo(() => {
    if (size <= 1670) {
      return { labelCol: { span: 8 }, wrapperCol: { span: 16 } }
    }
    return { labelCol: { span: 6 }, wrapperCol: { span: 18 } }
  }, [size])

  const handleConfirm = useCallback(() => {
    setIsEdit(false)
  }, [])

  const handleEdit = useCallback(() => {
    setShowModal(true)
    if (productDetail) {
      setCategoryId(productDetail.categoryId)
      setModuleBrandId(productDetail.moduleBrand)
      editForm.setFieldsValue({
        ...productDetail,
        productCategory: [productDetail.categoryId, productDetail.subCategoryId],
        module: productDetail.moduleBrand
          ? [productDetail.moduleBrand, productDetail.moduleProtocol]
          : undefined,
      })
      setShowProductImage(productDetail.showProductImage)
    }
  }, [editForm, productDetail])

  const formData = useMemo(() => {
    return [
      {
        key: 1,
        field: isEdit ? 'INPUT' : 'TEXT',
        name: 'productName',
        label: '产品名称',
        props: {
          suffix: !isEdit ? (
            <a className={styles['editor-icon']} onClick={handleEdit}>
              编辑
            </a>
          ) : (
            <Icon name="confirm" className={styles['confirm-icon']} onClick={handleConfirm} />
          ),
        },
      },
      ...infoFormData,
    ]
  }, [handleConfirm, handleEdit, isEdit])

  const onFinish = useCallback(
    (values) => {
      if (!productId) {
        return
      }
      const [cid, scid] = values.productCategory
      const [moduleBrand, moduleProtocol] = values.module || []
      dispatchAddOrUpdateProduct(
        {
          ...values,
          categoryId: cid,
          subCategoryId: scid,
          productCategory: undefined,
          productId,
          moduleBrand,
          moduleProtocol,
          module: undefined,
        },
        () => {
          fetchProductDetail?.({
            productId,
          })
          setShowModal(false)
        },
      )
    },
    [dispatchAddOrUpdateProduct, fetchProductDetail, productId],
  )

  const handleRelease = useCallback(() => {
    if (productId) {
      dispatchReleaseProduct(
        {
          productId,
        },
        () => {
          setShowReleaseModal(false)
        },
      )
    }
  }, [dispatchReleaseProduct, productId])

  useEffect(() => {
    if (productId) {
      fetchProductDetail?.({
        productId: productId,
      })
    }
  }, [fetchProductDetail, productId])

  useEffect(() => {
    if (productDetail) {
      form.setFieldsValue(productDetail)
      forceUpdate()
    }
  }, [form, productDetail])

  useEffect(() => {
    fetchProductCategoryOptions()
  }, [fetchProductCategoryOptions])
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>
        <span
          className={styles.icon}
          onClick={() => {
            navigate(-1)
          }}
        >
          <Icon name="back" color="#F46143" />
        </span>
        返回{productDetail?.productName}
      </h3>
      <div className={styles.info}>
        <div className={styles.img}>
          <img src={productDetail?.showProductImage || icon4} alt="" />
        </div>
        <div className={styles.form}>
          <Form
            form={form}
            data={formData}
            layout={layout}
            width="90%"
            row={{ gutter: 10 }}
            col={{ span: 8 }}
          />
        </div>
        <div className={styles.button}>
          <Button
            type="primary"
            onClick={() => {
              setShowReleaseModal(true)
            }}
          >
            发布产品
          </Button>
        </div>
      </div>
      <Modal
        open={showReleaseModal}
        title="发布产品"
        onCancel={() => {
          setShowReleaseModal(false)
        }}
        width={610}
        onOk={handleRelease}
        confirmLoading={releaseLoading}
      >
        <div className={styles.modal}>
          <div className={styles['release-info']}>
            您即将发布的产品为：<span className={styles.name}>{productDetail?.productName}</span>
          </div>
          <div className={styles.interpret}>产品发布后，将从开发阶段进入到正式投产或使用阶段</div>
          <div className={styles['confirm-info']}>
            <div className={styles.desc}>发布前，请确认以下已经完成：</div>
            <ul className={styles.list}>
              <li className={styles.item}>
                请确认产品的各项基本信息准确无误，产品发布后将无法修改和删除。
              </li>
              <li className={styles.item}>
                请确认设备的各项功能已完成开发和调试，发布后产品的功能修改只能通过OTA升级
              </li>
            </ul>
          </div>
        </div>
      </Modal>
      <AddForm
        title="编辑产品"
        visible={showModal}
        form={editForm}
        categoryId={categoryId}
        moduleBrand={moduleBrandId}
        categoryOptions={categoryOptions}
        onCancel={() => {
          setShowModal(false)
        }}
        onFinish={onFinish}
        imgUrl={showProductImage}
        confirmLoading={confirmLoading}
      />
    </div>
  )
}

export default Info
