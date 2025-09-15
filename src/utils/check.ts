/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2023-12-07 17:56:40
 * @Description: 正则校验
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
export const Regs = {
  number: /^[0-9]*$/,
  integer: /^[+]{0,1}(\d+)$/,
  figure: /^([1-9]\d*|0)(\.\d{1,100})?$/,
  rationalNumber: /^(-)?([1-9]\d*|0)(\.\d{1,100})?$/,
  char: /^[A-Za-z]+$/,
  upChar: /[A-Z]/,
  chinese: /^[\u4e00-\u9fa5]+$/gi,
  hasChinese: /[\u4E00-\u9FA5\uF900-\uFA2D]/,
  mobile: /^1[3456789]{1}[0-9]{9}$/,
  phone: /^([+][0-9]{2,3}[-])?(\(\d{3,4}\)|\d{3,4}-|\s)?\d{6,8}$/,
  numChar: /^[A-Za-z0-9]+$/,
  blankSpace: /\s/,
  email: /^([a-zA-Z0-9_-])+@([a-zA-Z0-9_-])+(.[a-zA-Z0-9_-])+/,
  password: /^[0-9A-Za-z]{6,20}$/,
  json: /\{"([a-zA-Z_]+)":(.+)\}/,
  /** 英文，数字 */
  enNum: /^[a-zA-Z0-9]+$/,
  /** 英文，数字，下划线 */
  en_Num: /^[a-zA-Z0-9_]+$/,
  /** 英文字母+数字 */
  enAndNum: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]+$/,
  /** 中英文，数字 */
  cnEnNum: /^[a-zA-Z0-9\u4e00-\u9fa5]+$/,
  /** 中英文数字下划线 */
  cnEn_Num: /^[a-zA-Z0-9\u4e00-\u9fa5_]+$/,
  charCn: /^[\u4e00-\u9fa5_a-zA-Z0-9\，\。]+$/,
  idCard:
    /^[1-9]\d{7}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}$|^[1-9]\d{5}[1-9]\d{3}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}([0-9]|X)$/,
  licencePlate:
    /(^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领A-Z]{1}[A-Z]{1}(([0-9]{5}[DF])|([DF]([A-HJ-NP-Z0-9])[0-9]{4}))$)|(^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领A-Z]{1}[A-Z]{1}[A-HJ-NP-Z0-9]{4}[A-HJ-NP-Z0-9挂学警港澳]{1}$)/,
}

export default class Check {
  // 纯数字
  static isAllNumber(s: string) {
    return Regs.number.test(s)
  }
  // 中英文数字
  static isCnEnNum(s: string) {
    return Regs.cnEnNum.test(s)
  }
  // 正整数（可以带＋号）
  static isInteger(s: string) {
    return Regs.integer.test(s)
  }
  // 正整数或小数
  static isFigure(s: string) {
    return Regs.figure.test(s)
  }
  // 纯字母
  static isAllChar(s: string) {
    return Regs.char.test(s)
  }
  // 纯大写字母
  static isAllUpChar(s: string) {
    return Regs.upChar.test(s)
  }
  // 纯中文字符
  static isAllChinese(s: string) {
    return Regs.chinese.test(s)
  }
  // 存在中文字符
  static hasChinese(s: string) {
    return Regs.hasChinese.test(s)
  }
  // 手机号码
  static isValidMobile(s: string) {
    return Regs.mobile.test(s)
  }
  // 电话号码
  static isValidPhone(s: string) {
    return Regs.phone.test(s)
  }
  // 仅数字和字母
  static onlyNumberOrChar(s: string) {
    return Regs.numChar.test(s)
  }
  // json格式
  static isJson(s: string) {
    return Regs.json.test(s)
  }
  // 存在空格
  static hasBlankSpace(s: string) {
    return Regs.blankSpace.test(s)
  }
  // 邮箱
  static isValidEmail(s: string) {
    return Regs.email.test(s)
  }
  // 密码
  static isValidPassword(s: string) {
    return Regs.password.test(s)
  }
  // 车牌
  static isValidLicencePate(s: string) {
    return Regs.licencePlate.test(s)
  }
  // 身份证
  static isValidIdCard(s: string) {
    return Regs.idCard.test(s)
  }
  // 非空
  static isNotEmpty(s: any) {
    return typeof s !== 'undefined' && String(s).trim() !== '' && s !== null
  }
  // 批量非空
  static AreAllNotEmpty(arr: any[]) {
    if (Array.isArray(arr)) {
      return arr.every((a) => Check.isNotEmpty(a))
    }
    return false
  }
}
