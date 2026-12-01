import { useId } from "react";

import classes from "./FilterGroup.module.css";

type FilterGroupProps<T extends string> = {
  legend: string;
  allLabel: string;
  options: readonly T[];
  value: T | null;
  onChange: (value: T | null) => void;
};

const FilterGroup = <T extends string>({ legend, allLabel, options, value, onChange }: FilterGroupProps<T>) => {
  const name = useId();
  const choices: { label: string; value: T | null }[] = [
    { label: allLabel, value: null },
    ...options.map(option => ({ label: option, value: option }))
  ];

  return (
    <fieldset className={classes.group}>
      <legend className={classes.legend}>{legend}</legend>
      <div className={classes.choices}>
        {choices.map(choice => (
          <label key={choice.label} className={classes.choice}>
            <input
              type="radio"
              className={classes.input}
              name={name}
              checked={value === choice.value}
              onChange={() => onChange(choice.value)}
            />
            {choice.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
};

export default FilterGroup;
