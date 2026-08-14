export interface AutocompleteInputProps {
  value?: string;
  onChange: (value: string) => void;
  options: string[];
  isDisabled?: boolean;
}