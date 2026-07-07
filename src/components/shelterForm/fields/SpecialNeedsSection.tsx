import { useController, type Control } from "react-hook-form";
import type { ShelterFormValues } from "../shelterSchema";
import { specialNeedsList } from "../../../app/consts/unsorted_consts";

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
    
      <label className="special-need-toggle">
        <input
          type="checkbox"
          checked={specialNeedsField.value}
          onChange={(e) => specialNeedsField.onChange(e.target.checked)}
          disabled={disabled}
        />
        Особые потребности
      </label>


      {showNeedsList && (
        <div className="needs-options">
          {specialNeedsList.map((need) => (
            <label key={need} className="need-option">
              <input
                type="checkbox"
                checked={currentNeeds.includes(need)} 
                onChange={() => handleNeedsToggle(need)}
                disabled={disabled}
              />
              {need}
            </label>
          ))}
        </div>
      )}
    </div>
  );
};