export interface SpecialNeedCheckboxProps {
  item: { value: string; label: string };
  checked: boolean | undefined;
  disabled: boolean | undefined;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface SpecialNeedsListProps {
  options: SpecialNeedItem[];
  needs: string[] | undefined;
  isLeukosisSelected: boolean | undefined;
  onToggle: (newNeeds: string[]) => void;
}

export interface SpecialNeedItem {
  value: string;
  label: string;
}