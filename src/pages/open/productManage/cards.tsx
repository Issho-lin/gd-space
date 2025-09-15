/*
 * @Author: linqibin
 * @Date: 2022-01-27 14:36:51
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-21 16:24:06
 * @Description: 开放平台-产品管理-卡片式列表
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Modal, TdWithCopy, SvgImg, FuncButton, Empty } from '@/components'
import LazyLoad from 'react-lazyload'
import dayjs from 'dayjs'
import cx from 'classnames'
import styles from './cards.module.less'
import icon4 from '@/assets/img/icon/icon-4.png'
import type { CardType, ListType } from '@/api/open/productManage'
import { FloatButton } from 'antd'

const Cards: React.FC<{
  data: CardType[]
  onEdit?: (o: ListType) => void
  onDelete?: (o: ListType) => void
}> = ({ data, onEdit, onDelete }) => {
  const [modal, contextHolder] = Modal.useModal()
  return (
    <div className={styles.card}>
      {!data.length ? (
        <div className={styles.empty}>
          <Empty />
        </div>
      ) : (
        <>
          {data.map((item, index) => (
            // eslint-disable-next-line react/no-array-index-key
            <div key={index} className={styles['card-item']}>
              <div className={styles['category-name']}>{item.subCategoryName}</div>
              <div className={styles['card-list']}>
                {item.productInfoList.map((o) => (
                  <LazyLoad key={o.productId} height={160} scrollContainer="#main-content">
                    <div className={styles['card-list-item']}>
                      <div className={styles.top}>
                        <div className={styles['supplier-net']}>
                          <img src={o.networkModeImagePath} alt="" />
                          <span>{o.supplierName}</span>
                        </div>
                        {o.pushStatus ? (
                          <span style={{ color: '#2EA63F' }}>已发布</span>
                        ) : (
                          <span style={{ color: '#F9A314' }}>未发布</span>
                        )}
                      </div>
                      <div className={styles.bottom}>
                        <div className={styles.img}>
                          <img src={o.showProductImage || icon4} alt="" />
                        </div>
                        <div className={styles.info}>
                          <span
                            className={cx(styles.name, 'text-over-ellipsis')}
                            title={o.productName}
                          >
                            {o.productName}
                          </span>
                          <span className={styles.key}>
                            <SvgImg name="key" className={styles['key-icon']} />
                            <span className={styles['key-text']}>
                              <TdWithCopy>{o.productCode}</TdWithCopy>
                            </span>
                          </span>
                          <span className={styles.time}>
                            创建时间 {dayjs(o.createTime).format('YYYY/MM/DD')}
                          </span>
                        </div>
                      </div>
                      <div className={styles.action}>
                        <FuncButton
                          code={['edit', 'delete']}
                          render={{
                            edit: <a onClick={() => onEdit?.(o)}>编辑</a>,
                            delete: (
                              <a
                                onClick={() => {
                                  modal.confirm({
                                    title: '确认删除?',
                                    className: 'confirm-modal',
                                    centered: true,
                                    onOk: () => onDelete?.(o),
                                  })
                                }}
                              >
                                删除
                              </a>
                            ),
                          }}
                        />
                      </div>
                    </div>
                  </LazyLoad>
                ))}
              </div>
            </div>
          ))}
          <FloatButton.BackTop
            target={() => document.getElementById('main-content') ?? document.body}
          />
        </>
      )}
      {contextHolder}
    </div>
  )
}

export default Cards
