/* eslint-disable react/no-array-index-key */
/*
 * @Author: linqibin
 * @Date: 2021-11-30 08:48:48
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-04 17:37:36
 * @Description: 表格按钮组件
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { cloneElement, useMemo } from 'react'
import { Space, Popconfirm, Dropdown, Divider } from 'antd'
import throttle from 'lodash/throttle'
import { Icon, Modal } from '@/components'
import styles from './tableAction.module.less'
import { useTranslation } from 'react-i18next'
import i18next from 'i18next'

interface IProps {
  data: {
    resId: string
    resCode: string
    resName: string
  }[]
  actionMap?: Record<string, string>
  onClick?: (actionType: string, record: any) => void
  record?: any
  disabled?: (item: string) => boolean
  ellipsis?: boolean
  hoverDelete?: boolean
  showCount?: number
  deleteTip?: (record: any) => string
  renderCustom?: Record<
    string,
    ((record: any, actions: string[]) => React.ReactElement | React.ReactElement[] | null) | null
  >
}

const TableAction: React.FC<IProps> = ({
  data,
  onClick,
  record,
  disabled,
  ellipsis = true,
  hoverDelete,
  showCount = 3,
  renderCustom,
  deleteTip = () => i18next.t('$确认删除?$', { ns: 'components' }),
}) => {
  const { t } = useTranslation('components')
  const [modal, contextHolder] = Modal.useModal()
  const handleClick = useMemo(() => {
    return throttle(
      async (item) => {
        await onClick?.(item, record)
      },
      500,
      {
        trailing: false,
      },
    )
  }, [onClick, record])
  const Buttons = useMemo(() => {
    return data
      ?.map((item) => {
        const disabledStyle: React.CSSProperties = disabled?.(item.resCode)
          ? {
              pointerEvents: 'none',
              color: '#BBCBE5',
            }
          : {}
        if (renderCustom && item.resCode in renderCustom) {
          const ele = renderCustom[item.resCode]?.(
            record,
            data.map((d) => d.resCode),
          )
          if (!ele) {
            return null
          }
          if (Array.isArray(ele)) {
            return ele.map((e, i) => {
              return cloneElement(e, {
                key: `${item.resId}-${i}`,
                onClick: e.props?.onClick ?? (() => handleClick(item.resCode)),
                style: disabledStyle,
              })
            })
          }
          return cloneElement(ele, {
            key: item.resId,
            onClick: ele.props?.onClick ?? (() => handleClick(item.resCode)),
            style: disabledStyle,
          })
        }
        switch (item.resCode) {
          case 'invoke':
            return (
              <a key={item.resId} onClick={() => handleClick(item.resCode)}>
                {record?.status === 1 ? t('$禁用$') : t('$启用$')}
              </a>
            )
          case 'delete':
            if (record.isShowSave) {
              return (
                <a key={item.resId} onClick={() => handleClick('abrogate')}>
                  {t('$取消$')}
                </a>
              )
            }
            if (hoverDelete) {
              return (
                <Popconfirm
                  key={item.resId}
                  title={deleteTip?.(record)}
                  onConfirm={() => handleClick(item.resCode)}
                >
                  <a>{item.resName}</a>
                </Popconfirm>
              )
            } else {
              return (
                <a
                  key={item.resId}
                  style={disabledStyle}
                  onClick={() => {
                    modal.confirm({
                      title: deleteTip?.(record),
                      centered: true,
                      onOk: async () => await handleClick(item.resCode),
                    })
                  }}
                >
                  {item.resName}
                </a>
              )
            }
          case 'undock':
            return (
              <Popconfirm
                key={item.resId}
                title={t('$确认移除？$')}
                onConfirm={() => handleClick(item.resCode)}
              >
                <a>{item.resName}</a>
              </Popconfirm>
            )
          case 'bind':
            return (
              <a key={item.resId} onClick={() => handleClick(item.resCode)}>
                {record?.bindStatus === 1 ? t('$解绑$') : t('$绑定$')}
              </a>
            )
          case 'hide':
            return (
              <a key={item.resId} onClick={() => handleClick(item.resCode)}>
                {record?.isHide === 1 ? t('$显示$') : t('$隐藏$')}
              </a>
            )
          case 'patrol':
            return (
              <a key={item.resId} style={disabledStyle} onClick={() => handleClick(item.resCode)}>
                {record?.status === 0 || record?.status === 2 ? t('$开始巡更$') : t('$执行任务$')}
              </a>
            )
          case 'bindStrategy':
            return (
              <a key={item.resId} onClick={() => handleClick(item.resCode)}>
                {record?.bindStatus === 1 ? t('$解绑策略$') : t('$绑定策略$')}
              </a>
            )
          case 'edit':
            return (
              <>
                {record?.isShowSave && (
                  <a key={item.resId} onClick={() => handleClick('save')}>
                    {t('$保存$')}
                  </a>
                )}
                {!record?.isShowSave && (
                  <a
                    key={item.resId}
                    onClick={() => handleClick(item.resCode)}
                    style={disabledStyle}
                  >
                    {t('$编辑$')}
                  </a>
                )}
              </>
            )
          default:
            return (
              <a key={item.resCode} style={disabledStyle} onClick={() => handleClick(item.resCode)}>
                {item.resName}
              </a>
            )
        }
      })
      .filter((item) => item !== null)
      .flat()
  }, [data, deleteTip, disabled, handleClick, hoverDelete, modal, record, renderCustom, t])
  const items = useMemo(() => {
    return Buttons.filter((item, index) => index >= showCount - 1 && item?.props.children).map(
      (item, index) => {
        return {
          key: index,
          label: item,
        }
      },
    )
  }, [Buttons, showCount])
  if (!data?.length) {
    return null
  }
  // 小于等于三个，全部显示，大于三个，只显示前两个，其他的下拉菜单显示
  return (
    <>
      <Space size="small" className={styles['table-actions']}>
        {Buttons?.map((item, index) => {
          if (!ellipsis || Buttons.length < showCount + 1 || index < showCount - 1) {
            return (
              <React.Fragment key={index}>
                {item}
                {index < Buttons.length - 1 && <Divider type="vertical" />}
              </React.Fragment>
            )
          }
          return null
        })}
        {ellipsis && Buttons.length > showCount && (
          <Dropdown
            overlayClassName="table-actions-overlay"
            placement="bottom"
            menu={{
              items,
            }}
          >
            <a className={styles['overlay-title']}>
              <Icon name="overflow" size={16} color="#1046FF" />
            </a>
          </Dropdown>
        )}
      </Space>
      {contextHolder}
    </>
  )
}
export default TableAction
