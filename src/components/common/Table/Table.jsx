import styles from './Table.module.css';

const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

const Table = ({
  columns,
  data,
  onRowClick,
  onSort,
  sortColumn,
  sortDirection,
  striped = false,
  hoverable = true,
  loading = false,
  emptyText = 'Không có dữ liệu',
  emptyIcon: EmptyIcon,
  emptyDescription,
  className = '',
}) => {
  const handleSort = (column) => {
    if (!column.sortable || onSort === undefined) return;
    const newDirection = sortColumn === column.key && sortDirection === 'asc' ? 'desc' : 'asc';
    onSort(column.key, newDirection);
  };

  if (!data || data.length === 0) {
    return (
      <div className={styles.emptyWrapper}>
        {EmptyIcon && (
          <div className={styles.emptyIcon}>
            <EmptyIcon size={48} />
          </div>
        )}
        <p className={styles.emptyText}>{emptyText}</p>
        {emptyDescription && <p className={styles.emptyDesc}>{emptyDescription}</p>}
      </div>
    );
  }

  return (
    <div className={`${styles.wrapper} ${className}`}>
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  style={col.width ? { width: col.width } : {}}
                  className={`
                    ${col.sortable ? styles.sortable : ''}
                    ${sortColumn === col.key ? styles.sorted : ''}
                  `}
                  onClick={() => handleSort(col)}
                  aria-sort={sortColumn === col.key ? (sortDirection === 'asc' ? 'ascending' : 'descending') : undefined}
                >
                  <div className={styles.thContent}>
                    <span>{col.title}</span>
                    {col.sortable && (
                      <span className={styles.sortIcon}>
                        {sortColumn === col.key ? (
                          sortDirection === 'asc' ? (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polyline points="18 15 12 9 6 15" />
                            </svg>
                          ) : (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polyline points="6 9 12 15 18 9" />
                            </svg>
                          )
                        ) : (
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.3">
                            <polyline points="18 15 12 9 6 15" />
                          </svg>
                        )}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, idx) => (
                <tr key={idx} className={styles.skeletonRow}>
                  {columns.map((col) => (
                    <td key={col.key}>
                      <div className={styles.skeletonCell} />
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              data.map((row, rowIdx) => (
                <tr
                  key={row.id || rowIdx}
                  className={`
                    ${striped && rowIdx % 2 === 1 ? styles.striped : ''}
                    ${hoverable ? styles.hoverable : ''}
                    ${onRowClick ? styles.clickable : ''}
                  `}
                  onClick={() => onRowClick && onRowClick(row)}
                >
                  {columns.map((col) => (
                    <td key={col.key}>
                      {col.render ? col.render(row[col.key], row) : String(row[col.key] ?? '')}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
