import React, { cloneElement, useMemo } from 'react'
import { Space, Dropdown, Divider, Modal } from 'antd'
import throttle from 'lodash/throttle'
import { Icon } from '@/components'
import styles from './action.module.less'
import { useTranslation } from 'react-i18next'
const TableAction: React.FC<{
  data: {
    resId: string
    resCode: string
    resName: string
  }[]
  onClick?: (actionType: string, record: any) => void
  record?: any
  disabled?: (item: string) => boolean
  ellipsis?: boolean
  deleteTip?: (record: any) => string
  render?: Record<string, (record: any) => React.ReactElement | null>
}> = ({
  data,
  onClick,
  record,
  disabled,
  ellipsis = true,
  render,
  deleteTip = () => t('$确认删除?$'),
}) => {
  const { t } = useTranslation('components')
  const [modal, contextHolder] = Modal.useModal()
  const handleClick = useMemo(() => {
    return throttle(
      (item) => {
        onClick?.(item, record)
      },
      500,
      {
        trailing: false,
      },
    )
  }, [onClick, record])
  const Buttons = useMemo(() => {
    return data?.map((item) => {
      const disabledStyle: React.CSSProperties = disabled?.(item.resCode)
        ? {
            pointerEvents: 'none',
            color: '#999',
          }
        : {}
      if (render && item.resCode in render) {
        const ele = render[item.resCode]?.(record)
        if (!ele) {
          return <React.Fragment key={item.resId}>{ele}</React.Fragment>
        }
        return cloneElement(ele, {
          key: item.resId,
          onClick: () => handleClick(item.resCode),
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
          return (
            <a
              key={item.resId}
              style={disabledStyle}
              onClick={() => {
                modal.confirm({
                  title: deleteTip?.(record),
                  onOk: () => handleClick(item.resCode),
                })
              }}
            >
              {item.resName}
            </a>
          )
        default:
          return (
            <a key={item.resCode} style={disabledStyle} onClick={() => handleClick(item.resCode)}>
              {item.resName}
            </a>
          )
      }
    })
  }, [data, deleteTip, disabled, handleClick, modal, record, render])
  const items = useMemo(() => {
    return Buttons.filter((_item, index) => {
      return index > 1 && _item.props.children
    }).map((item, index) => ({
      key: index,
      label: item,
    }))
  }, [Buttons])
  if (!data?.length) {
    return null
  }
  // 小于等于三个，全部显示，大于三个，只显示前两个，其他的下拉菜单显示
  return (
    <>
      <Space size="small" className={styles['table-actions']}>
        {Buttons?.map((item, index) => {
          if (!ellipsis || Buttons.length < 4 || index < 2) {
            return (
              // eslint-disable-next-line react/no-array-index-key
              <React.Fragment key={index}>
                {item}
                {index < Buttons.length - 1 && <Divider type="vertical" />}
              </React.Fragment>
            )
          }
          return null
        })}
        {ellipsis && Buttons.length > 3 && (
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
