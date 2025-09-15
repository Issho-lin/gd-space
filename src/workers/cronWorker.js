self.importScripts('/matcher.js')

self.onmessage = (e) => {
  var cronExp = e.data.cronExp
  // var res = cronjsMatcher.getFutureMatches(cronExp, { matchCount: 10 })
  getFutureMatches()
  self.postMessage(cronExp + ' ' + 6666)
}
