/*
 * @Author: linqibin
 * @Date: 2022-02-21 15:18:36
 * @LastEditors: liuyue
 * @LastEditTime: 2022-12-19 10:44:49
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Icon, PreviewImg } from '@/components'
import { ParkCardBusinessTypes, LicencePlateColor } from '@/assets/define/const'
import styles from './car.module.less'
import type { LogListType, CardListType } from '@/api/community/park/card'

export const filtersOptions = [
  {
    value: 1,
    label: '正常',
  },
  {
    value: 0,
    label: '已过期',
  },
  {
    value: 2,
    label: '已注销',
  },
]

export const builldColumns = (size: number) => {
  let validColumn: any = [
    {
      key: 'startTime',
      title: '有效开始日期',
      ellipsis: true,
      width: 140,
    },
    {
      key: 'endTime',
      title: '有效截止日期',
      ellipsis: true,
      width: 140,
    },
  ]
  if (size < 1440) {
    validColumn = [
      {
        key: 'validTime',
        title: '有效日期',
        ellipsis: true,
        width: 220,
        render: (_text: string, record: CardListType) => {
          return (
            <span style={{ textAlign: 'center' }}>
              {record.startTime} ~{/* <br /> */}
              {record.endTime}
            </span>
          )
        },
      },
    ]
  }

  return [
    {
      key: 'projectName',
      title: '项目名称',
      ellipsis: true,
      width: 160,
    },
    {
      key: 'userName',
      title: '办理人',
      ellipsis: true,
      width: 100,
    },
    {
      key: 'userMobile',
      title: '手机号码',
      ellipsis: true,
      width: 140,
    },
    {
      key: 'packageName',
      title: '月卡套餐',
      ellipsis: true,
      width: 140,
    },
    {
      key: 'plate',
      title: '车牌号码',
      ellipsis: true,
      width: 140,
    },
    ...validColumn,
    {
      key: 'createTime',
      title: '创建时间',
      ellipsis: true,
      width: 180,
    },
    // {
    //   key: 'status',
    //   title: '月卡状态',
    //   render: (status: number) => <ValidStatusSpan status={status} />,
    //   ellipsis: true,
    //   width: 100,
    //   fixed: 'right' as 'right',
    // },
  ]
}

export const _carColumns = [
  {
    key: 'plate',
    title: '车牌号码',
  },
  {
    key: 'plateColor',
    title: '车牌颜色',
    render: (code: string) => {
      return LicencePlateColor.find((item) => item.value === code)?.label
    },
  },
  {
    key: 'carBrand',
    title: '品牌型号',
  },
  {
    key: 'carColour',
    title: '车辆颜色',
  },
  {
    key: 'carOwner',
    title: '车辆所有人',
  },
  {
    key: 'carOwnerMobile',
    title: '联系电话',
  },
  {
    key: 'showCarPicture',
    title: '车辆资料',
    render: (src: string) => {
      return (
        <div className={styles['car-pic-span']}>
          {src ? (
            <PreviewImg src={src} width={58} height={42} />
          ) : (
            <Icon name="pic" size={18} color="#d3e9fb" />
          )}
        </div>
      )
    },
  },
]

export const carFormData = [
  {
    key: 1,
    field: 'TEXT',
    label: '车牌号码',
    name: 'plate',
  },
  {
    key: 6,
    field: 'TEXT',
    label: '车牌颜色',
    name: 'plateColor',
  },
  {
    key: 2,
    field: 'TEXT',
    label: '车辆品牌',
    name: 'carBrand',
  },
  {
    key: 3,
    field: 'TEXT',
    label: '车辆颜色',
    name: 'carColour',
  },
  {
    key: 4,
    field: 'TEXT',
    label: '手机号码',
    name: 'carOwnerMobile',
  },
  {
    key: 5,
    field: 'TEXT',
    label: '车辆所有人',
    name: 'carOwner',
  },
]

export const recordColumns = [
  {
    key: 'businessType',
    title: '办理业务',
    render: (code: number) => {
      return ParkCardBusinessTypes.find((b) => b.value === code)?.label
    },
  },
  {
    key: 'validate',
    title: '月卡有效期',
    render: (_text: string, record: LogListType) => {
      return record.startTime + ' - ' + record.endTime
    },
  },
  {
    key: 'createTime',
    title: '操作时间',
  },
]

export const _packageBase = (base: number) => {
  switch (base) {
    case 0:
      return '1天'
    case 1:
      return '1个月'
    case 2:
      return '1个季度'
    case 3:
      return '半年'
    case 4:
      return '1年'
    default:
      break
  }
}

export const buildPeriodList = (base: number, maxNum: number) => {
  if (!maxNum) {
    return []
  }
  const monthNumsMap = [0, 1, 3, 6, 12]
  return new Array(maxNum).fill(undefined).map((_item, index) => {
    if (base === 0) {
      return {
        label: `${index + 1}天`,
        value: index + 1,
      }
    }
    return {
      label: `${(index + 1) * monthNumsMap[base]}个月`,
      value: index + 1,
    }
  })
}

export const carPicKeys = [
  'carPicture',
  'showCarPicture',
  'carInsurancePicture',
  'showCarInsurancePicture',
  'passLicensePicture',
  'showPassLicensePicture',
  'passLicenseBackPicture',
  'showPassLicenseBackPicture',
  'drivingLicensePicture',
  'showDrivingLicensePicture',
  'drivingLicenseBackPicture',
  'showDrivingLicenseBackPicture',
]

export const detailMap = (data: any) => {
  return [
    {
      label: '办理人',
      value: data?.userName,
    },
    {
      label: '项目名称',
      value: data?.projectName,
    },
    {
      label: '手机号码',
      value: data?.userMobile,
    },
    {
      label: '停车套餐',
      value: data?.packageName,
      isRed: true,
    },
    {
      label: '有 效 期 ',
      value: data?.startTime + ' ~ ' + data?.endTime,
    },
    {
      label: '办理金额',
      value: data?.cashAmount + '元',
      subValue: '已优惠' + data?.deductedAmount + '元',
      isRed: true,
    },
    {
      label: '创建时间',
      value: data?.createTime,
    },
  ]
}
