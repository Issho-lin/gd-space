import React from 'react'
import { Router } from 'react-router'
import { history as browserHistory } from '@/utils/history'
import type { BrowserHistory } from 'history'
import type { BrowserRouterProps } from 'react-router-dom'

const BrowserRouter: React.FC<BrowserRouterProps> = ({ basename, children }) => {
  const historyRef = React.useRef<BrowserHistory>(browserHistory)

  const history = historyRef.current
  const [state, setState] = React.useState({
    action: history.action,
    location: history.location,
  })

  React.useLayoutEffect(() => history.listen(setState), [history])

  return (
    <Router
      basename={basename}
      location={state.location}
      navigationType={state.action}
      navigator={history}
    >
      {children}
    </Router>
  )
}

export default BrowserRouter
