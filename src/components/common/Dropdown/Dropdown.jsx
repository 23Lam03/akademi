import { useState, useRef, useEffect } from 'react';
import styles from './Dropdown.module.css';

const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

const DefaultIcon = () => (
  <svg
    className={styles.itemIcon}
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

function Dropdown({
  trigger,
  items = [],
  className = '',
  menuClassName = '',
  triggerClassName = '',
  align = 'left',
  onSelect,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  const handleItemClick = (item) => {
    if (item.disabled) return;
    if (item.onClick) {
      item.onClick(item);
    }
    if (onSelect) {
      onSelect(item);
    }
    setIsOpen(false);
  };

  const alignClass = styles[`align${capitalize(align)}`];

  const renderMenuItems = () => {
    return items.map((item, index) => {
      if (item.divider) {
        return <div key={`divider-${index}`} className={styles.divider} />;
      }

      const IconComponent = item.icon;

      return (
        <button
          key={item.id || index}
          className={`${styles.menuItem} ${item.disabled ? styles.disabled : ''}`}
          onClick={() => handleItemClick(item)}
          disabled={item.disabled}
          role="menuitem"
        >
          {IconComponent && (
            <span className={styles.itemIconWrapper}>
              <IconComponent />
            </span>
          )}
          <span className={styles.itemLabel}>{item.label}</span>
          {item.trailingIcon && (
            <span className={styles.itemTrailingIcon}>
              <item.trailingIcon />
            </span>
          )}
        </button>
      );
    });
  };

  return (
    <div
      ref={dropdownRef}
      className={`${styles.dropdown} ${className}`}
    >
      <div
        ref={triggerRef}
        className={`${styles.trigger} ${triggerClassName}`}
        onClick={toggleDropdown}
        role="button"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        {trigger}
        <span className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ''}`}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </div>

      {isOpen && (
        <div
          className={`${styles.menu} ${alignClass} ${menuClassName}`}
          role="menu"
        >
          {renderMenuItems()}
        </div>
      )}
    </div>
  );
}

export default Dropdown;
