import { useController, type Control } from "react-hook-form";
import type { ShelterFormValues } from "../shelterSchema";
import { specialNeedsList } from '../fields/cityField/consts/unsorted_consts';

interface SpecialNeedsSectionProps {
  control: Control<ShelterFormValues>;
  disabled?: boolean;
}

export const SpecialNeedsSection = ({
  control,
  disabled
}: SpecialNeedsSectionProps) => {

  const { field: specialNeedsField } = useController({
    name: "specialNeeds",
    control,
  });

  const { field: needsField } = useController({
    name: "needs",
    control,
  });

  const currentNeeds = needsField.value || [];
  const showNeedsList = specialNeedsField.value === true;

  const handleNeedsToggle = (need: string) => {
    const newNeeds = currentNeeds.includes(need)
      ? currentNeeds.filter((n) => n !== need)
      : [...currentNeeds, need];

    needsField.onChange(newNeeds);
  };

  return (
    <div className="special-needs-section">

      <label
        className="special-need-toggle"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          cursor: disabled ? 'not-allowed' : 'pointer'
        }}
      >
        <input
          type="checkbox"
          checked={specialNeedsField.value}
          onChange={(e) => specialNeedsField.onChange(e.target.checked)}
          disabled={disabled}
        />
        Особые потребности
      </label>

      {showNeedsList && (
        <div className="needs-options" style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {specialNeedsList.map((need) => (
            <label
              key={need}
              className="need-option"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', cursor: disabled ? 'not-allowed' : 'pointer' }}
            >
              <input
                type="checkbox"
                checked={currentNeeds.includes(need)}
                onChange={() => handleNeedsToggle(need)}
                disabled={disabled}
                style={{ margin: 0 }}
              />
              {need}
            </label>
          ))}
        </div>
      )}
    </div>
  );
};