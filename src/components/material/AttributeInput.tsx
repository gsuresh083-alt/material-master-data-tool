import type { Attribute, MaterialSpecification } from "../../types";
import { Field, Input, Select } from "../ui/controls";

export function AttributeInput({
  attribute,
  specs,
  onChange,
  showError
}: {
  attribute: Attribute;
  specs: MaterialSpecification;
  onChange: (key: string, value: string | number | boolean) => void;
  showError?: boolean;
}) {
  const value = specs[attribute.key];
  const missing = attribute.mandatory && (value === undefined || value === "");
  const error = showError && missing ? "This field is required" : undefined;

  const hint = attribute.unit ? attribute.unit : undefined;

  const control = () => {
    switch (attribute.dataType) {
      case "Dropdown":
        return (
          <Select value={String(value ?? "")} onChange={(e) => onChange(attribute.key, e.target.value)}>
            <option value="">Select…</option>
            {attribute.allowedValues?.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </Select>
        );
      case "Boolean":
        return (
          <Select value={String(value ?? "")} onChange={(e) => onChange(attribute.key, e.target.value)}>
            <option value="">Select…</option>
            <option value="YES">YES</option>
            <option value="NO">NO</option>
          </Select>
        );
      case "Number":
        return (
          <Input
            type="number"
            value={value === undefined ? "" : String(value)}
            placeholder={attribute.helpText ?? `Enter ${attribute.label.toLowerCase()}`}
            onChange={(e) => onChange(attribute.key, e.target.value === "" ? "" : Number(e.target.value))}
          />
        );
      case "Date":
        return <Input type="date" value={String(value ?? "")} onChange={(e) => onChange(attribute.key, e.target.value)} />;
      default:
        return (
          <Input
            value={String(value ?? "")}
            placeholder={attribute.helpText ?? `Enter ${attribute.label.toLowerCase()}`}
            onChange={(e) => onChange(attribute.key, e.target.value)}
          />
        );
    }
  };

  return (
    <Field label={attribute.label} required={attribute.mandatory} hint={hint} help={attribute.helpText} error={error}>
      {control()}
    </Field>
  );
}
