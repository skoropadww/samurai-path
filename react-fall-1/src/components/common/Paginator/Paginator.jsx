import React from 'react'
import s from './Paginator.module.css'

/**
 * Пагинация с окном страниц.
 * totalItemsCount / pageSize → число страниц,
 * portionSize — сколько номеров показывать вокруг текущей.
 */
const Paginator = ({
  totalItemsCount,
  pageSize,
  currentPage,
  onPageChanged,
  portionSize = 10,
}) => {
  const pagesCount = Math.ceil(totalItemsCount / pageSize) || 1

  let leftPage = Math.max(1, currentPage - Math.floor(portionSize / 2))
  let rightPage = leftPage + portionSize - 1

  if (rightPage > pagesCount) {
    rightPage = pagesCount
    leftPage = Math.max(1, rightPage - portionSize + 1)
  }

  const pages = []
  for (let i = leftPage; i <= rightPage; i++) {
    pages.push(i)
  }

  return (
    <div className={s.pagination}>
      {currentPage > 1 && (
        <span className={s.pageNav} onClick={() => onPageChanged(currentPage - 1)}>
          ←
        </span>
      )}

      {leftPage > 1 && (
        <>
          <span
            className={currentPage === 1 ? s.selectedPage : ''}
            onClick={() => onPageChanged(1)}
          >
            1
          </span>
          {leftPage > 2 && <span className={s.pageDots}>...</span>}
        </>
      )}

      {pages.map((page) => (
        <span
          key={page}
          className={currentPage === page ? s.selectedPage : ''}
          onClick={() => onPageChanged(page)}
        >
          {page}
        </span>
      ))}

      {rightPage < pagesCount && (
        <>
          {rightPage < pagesCount - 1 && <span className={s.pageDots}>...</span>}
          <span
            className={currentPage === pagesCount ? s.selectedPage : ''}
            onClick={() => onPageChanged(pagesCount)}
          >
            {pagesCount}
          </span>
        </>
      )}

      {currentPage < pagesCount && (
        <span className={s.pageNav} onClick={() => onPageChanged(currentPage + 1)}>
          →
        </span>
      )}
    </div>
  )
}

export default Paginator
