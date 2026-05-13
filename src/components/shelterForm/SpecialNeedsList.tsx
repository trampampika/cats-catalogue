import React from "react";
import type {SpecialNeedsListProps, SpecialNeedCheckboxProps} from './specialNeedsTypes.tsx';

export const SpecialNeedCheckbox = ({
  item,
  checked,
  disabled,
  onChange,
}: SpecialNeedCheckboxProps) => (
  <label style={{ opacity: disabled ? 0.6 : 1 }}>
    <input
      type="checkbox"
      value={item.value}
      checked={checked}
      disabled={disabled}
      onChange={onChange}
    />{" "}
    {item.label}
  </label>
);

export const SpecialNeedsList = ({
  options,
  needs,
  isLeukosisSelected,
  onToggle,
}: SpecialNeedsListProps) => (
  <>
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
            const current = needs ?? []; // ✅ Гарантируем, что current всегда string[]
            const next = e.target.checked
              ? [...current, item.value]
              : current.filter((n) => n !== item.value);
            onToggle(next);
          }}
        />
      );
    })}
  </>
);
