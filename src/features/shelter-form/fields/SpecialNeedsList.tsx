import React from "react";
import type {SpecialNeedsListProps, SpecialNeedCheckboxProps} from './specialNeedsTypes.tsx';

export const SpecialNeedCheckbox = ({
  item,
  checked,
  disabled,
  onChange,
}: SpecialNeedCheckboxProps) => (
  <label className={`special-need-checkbox ${disabled ? 'special-need-checkbox--disabled' : ''}`}>
    <input
      type="checkbox"
      className="special-need-checkbox__input"
      value={item.value}
      checked={checked}
      disabled={disabled}
      onChange={onChange}
    />
    <span className="special-need-checkbox__box"></span>
    <span className="special-need-checkbox__label">{item.label}</span>
  </label>
);

export const SpecialNeedsList = ({
  options,
  needs,
  isLeukosisSelected,
  onToggle,
}: SpecialNeedsListProps) => (
  <div className="special-needs-list">
    {options.map((item) => {
      const isDisabled =
        item.value === "Есть другие коты" && isLeukosisSelected;
      const isChecked = needs?.includes(item.value) ?? false;

      return (
        <SpecialNeedCheckbox
          key={item.value}
          item={item}
          checked={isChecked}
          disabled={isDisabled}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            const current = needs ?? [];
            const next = e.target.checked
              ? [...current, item.value]
              : current.filter((n) => n !== item.value);
            onToggle(next);
          }}
        />
      );
    })}
  </div>
);