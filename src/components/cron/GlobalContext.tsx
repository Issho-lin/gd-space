import { createContext } from 'react'
const globalContextDefaultData = {
  language: {
    // 面板标题,
    // panel title,
    paneTitle: {
      second: '秒',
      minute: '分',
      hour: '时',
      day: '日',
      month: '月',
      week: '周',
      year: '年',
    },

    // assign  指定
    assign: '指定',
    // Don't assign  不指定
    donTAssign: '不指定',

    // Every minute ...   每一秒钟、每一分钟
    everyTime: {
      second: '每秒钟',
      minute: '每分钟',
      hour: '每小时',
      day: '每日',
      month: '每月',
      week: '每周',
      year: '每年',
    },

    // weel option  周选项
    week: {
      sun: '日',
      mon: '一',
      tue: '二',
      wed: '三',
      thu: '四',
      fri: '五',
      sat: '六',
    },
    // from [a] to [b] [unit], executed once [unit]    a 到 b 每一个时间单位执行一次
    aTob: {
      second: (AInput: React.ReactNode, BInput: React.ReactNode) => (
        <span>
          从 {AInput} - {BInput} 秒，每秒执行一次
        </span>
      ),
      minute: (AInput: React.ReactNode, BInput: React.ReactNode) => (
        <span>
          周期从 {AInput}&nbsp;&nbsp;到&nbsp;&nbsp;{BInput} 分
        </span>
      ),
      hour: (AInput: React.ReactNode, BInput: React.ReactNode) => (
        <span>
          周期从 {AInput}&nbsp;&nbsp;到&nbsp;&nbsp;{BInput} 时
        </span>
      ),
      day: (AInput: React.ReactNode, BInput: React.ReactNode) => (
        <span>
          周期从 {AInput}&nbsp;&nbsp;到&nbsp;&nbsp;{BInput} 日
        </span>
      ),
      month: (AInput: React.ReactNode, BInput: React.ReactNode) => (
        <span>
          周期从 {AInput}&nbsp;&nbsp;到&nbsp;&nbsp;{BInput} 月
        </span>
      ),
      week: (AInput: React.ReactNode, BInput: React.ReactNode) => (
        <span>
          周期从星期 {AInput}&nbsp;&nbsp;到星期&nbsp;&nbsp;{BInput}
        </span>
      ),
      year: (AInput: React.ReactNode, BInput: React.ReactNode) => (
        <span>
          周期从 {AInput}&nbsp;&nbsp;到&nbsp;&nbsp;{BInput} 年
        </span>
      ),
    },

    // from [a] [unit] start, every [b] Execute once [unit]   从 a 开始, 每一个时间单位执行一次
    aStartTob: {
      second: (AInput: React.ReactNode, BInput: React.ReactNode) => (
        <span>
          从 {AInput} 秒开始，每 {BInput} 秒执行一次
        </span>
      ),
      minute: (AInput: React.ReactNode, BInput: React.ReactNode) => (
        <span>
          周期从 {AInput} 分开始，每 {BInput} 分执行一次
        </span>
      ),
      hour: (AInput: React.ReactNode, BInput: React.ReactNode) => (
        <span>
          周期从 {AInput} 时开始，每 {BInput} 小时执行一次
        </span>
      ),
      day: (AInput: React.ReactNode, BInput: React.ReactNode) => (
        <span>
          周期从 {AInput} 日开始，每 {BInput} 日执行一次
        </span>
      ),
      month: (AInput: React.ReactNode, BInput: React.ReactNode) => (
        <span>
          周期从 {AInput} 日开始，每 {BInput} 月执行一次
        </span>
      ),

      // [n] in the NTH week of this month    本月第 n 周的 星期[n] 执行一次
      week: (AInput: React.ReactNode, BInput: React.ReactNode) => (
        <span>
          第 {AInput} 周的星期 {BInput}
        </span>
      ),

      // 本月的最后一个 星期[n] 执行一次
      week2: (AInput: React.ReactNode) => <span>本月的最后一个星期 {AInput}</span>,

      year: (AInput: React.ReactNode, BInput: React.ReactNode) => (
        <span>
          从 {AInput} 年开始，每 {BInput} 年执行一次
        </span>
      ),
    },
  },
  minYear: new Date().getFullYear(),
  maxYear: new Date().getFullYear() + 2,
}
const QnnReactCronContext = createContext(globalContextDefaultData)
export default QnnReactCronContext
