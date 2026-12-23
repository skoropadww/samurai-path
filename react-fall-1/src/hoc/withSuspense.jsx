import React, { Suspense } from 'react'

/**
 * HOC: оборачивает lazy-компонент в Suspense.
 * Возвращает компонент, его нужно рендерить как <WithSuspense />.
 */
const withSuspense = (Component) => {
  const SuspendedComponent = (props) => (
    <Suspense fallback={<div>Loading...</div>}>
      <Component {...props} />
    </Suspense>
  )

  return SuspendedComponent
}

export default withSuspense
