/*
 * @Author: linqibin
 * @Date: 2021-12-13 10:52:28
 * @LastEditors: linqibin
 * @LastEditTime: 2022-09-21 15:39:18
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Regs } from '@/utils/check'

export const buildFormData = (projectOptions: OptionsType[], isEdit: boolean) => {
  const data = [
    {
      key: '1',
      field: 'SELECT',
      name: 'projectId',
      label: '项目名称',
      options: projectOptions,
      rules: [{ required: true, message: '请选择项目名称' }],
    },
    {
      key: '2',
      field: 'INPUT',
      name: 'projectCode',
      label: '项目编号',
      props: {
        disabled: true,
        placeholder: '自动关联',
      },
    },
    {
      key: '3',
      field: 'INPUT',
      name: 'androidBluetooth',
      label: 'Android蓝牙开门阈值',
      rules: [{ pattern: Regs.rationalNumber, message: '请输入一个有效数字' }],
    },
    {
      key: '4',
      field: 'INPUT',
      name: 'androidWifi',
      label: 'Androidwifi开门阈值',
      rules: [{ pattern: Regs.rationalNumber, message: '请输入一个有效数字' }],
    },
    {
      key: '5',
      field: 'INPUT',
      name: 'iosBluetooth',
      label: 'IOS蓝牙开门阈值',
      rules: [{ pattern: Regs.rationalNumber, message: '请输入一个有效数字' }],
    },
    {
      key: '6',
      field: 'RADIO',
      name: 'doorOpenRecord',
      label: '上传开门记录',
      initialValue: 0,
      options: [
        {
          value: 1,
          label: '是',
        },
        {
          value: 0,
          label: '否',
        },
      ],
    },
    {
      key: '8',
      field: 'RADIO',
      name: 'isEnableRemoteOpen',
      label: '开启远程开门',
      initialValue: 0,
      options: [
        {
          value: 1,
          label: '是',
        },
        {
          value: 0,
          label: '否',
        },
      ],
    },
    {
      key: '9',
      field: 'RADIO',
      name: 'isEnableTempStopPay',
      label: '开启临停缴费',
      initialValue: 0,
      options: [
        {
          value: 1,
          label: '是',
        },
        {
          value: 0,
          label: '否',
        },
      ],
    },
    {
      key: '10',
      field: 'RADIO',
      name: 'isEnableVisitorAppoint',
      label: '开启访客邀请',
      initialValue: 0,
      options: [
        {
          value: 1,
          label: '是',
        },
        {
          value: 0,
          label: '否',
        },
      ],
    },
    {
      key: '7',
      field: 'INPUT',
      name: 'passwordValidity',
      label: '门禁密码有效期',
      props: {
        placeholder: '小时',
      },
      rules: [{ pattern: Regs.numChar, message: '请输入一个正整数' }],
    },
  ]
  if (isEdit) {
    // @ts-ignore
    data[0] = {
      key: '1',
      field: 'TEXT',
      name: 'projectName',
      label: '项目名称',
    }
  }
  return data
}
