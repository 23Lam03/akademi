import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import styles from './Radio.module.css';

const Radio = forwardRef(({
  label,
  checked = false,
  onChange,
  disabled = false,
  value,
  name,
  id,
  className = '',
  ...props
}, ref) => {
  const internalRef = useRef(null);
  const inputRef = ref || internalRef;

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    blur: () => inputRef.current?.blur(),
  }));

  const generateId = () => `radio-${Math.random().toString(36).substr(2, 9)}`;
  const radioId = id || generateId();

  const handleChange = (e) => {
    if (disabled) return;
    if (onChange) {
      onChange(e);
    }
  };

  const wrapperClasses = [
    styles.radioWrapper,
    disabled && styles.radioDisabled,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <label className={wrapperClasses}>
      <input
        ref={inputRef}
        type="radio"
        id={radioId}
        name={name}
        value={value}
        checked={checked}
        onChange={handleChange}
        disabled={disabled}
        className={styles.radioInput}
        {...props}
      />
      <span className={`${styles.radioDot} ${checked ? styles.radioDotChecked : ''}`} aria-hidden="true">
        <span className={styles.radioInnerDot} />
      </span>
      {label && (
        <span className={styles.labelText}>
          {label}
        </span>
      )}
    </label>
  );
});

Radio.displayName = 'Radio';

const RadioGroup = ({
  children,
  name,
  value,
  onChange,
  disabled = false,
  className = '',
}) => {
  const generatedName = name || `radio-group-${Math.random().toString(36).substr(2, 9)}`;

  const handleChildChange = (childValue) => {
    if (onChange) {
      onChange(childValue);
    }
  };

  const renderChildren = () => {
    return React.Children.map(children, (child) => {
      if (child && child.type === Radio) {
        return React.cloneElement(child, {
          name: generatedName,
          checked: child.props.value === value,
          onChange: (e) => handleChildChange(child.props.value),
          disabled: disabled || child.props.disabled,
        });
      }
      return child;
    });
  };

  const groupClasses = [
    styles.radioGroup,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={groupClasses} role="radiogroup">
      {renderChildren()}
    </div>
  );
};

RadioGroup.displayName = 'RadioGroup';

Radio.RadioGroup = RadioGroup;

export { RadioGroup };
export default Radio;
