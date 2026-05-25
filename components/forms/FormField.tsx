import type { ComponentPropsWithoutRef } from "react";

type BaseFieldProps = {
  label: string;
  name: string;
  required?: boolean;
};

type InputFieldProps = BaseFieldProps &
  ComponentPropsWithoutRef<"input"> & {
    variant?: "input";
  };

type TextareaFieldProps = BaseFieldProps &
  ComponentPropsWithoutRef<"textarea"> & {
    variant: "textarea";
  };

export function FormField(props: InputFieldProps | TextareaFieldProps) {
  const { label, name, required } = props;
  const fieldClass =
    "mt-2 w-full rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#6F6F6F] focus:border-[#00D4FF]";

  if (props.variant === "textarea") {
    const textareaProps = {
      ...props,
    } as ComponentPropsWithoutRef<"textarea"> & {
      label?: string;
      variant?: string;
    };
    delete textareaProps.label;
    delete textareaProps.variant;

    return (
      <label className="block text-sm font-medium text-[#DCDCDC]">
        {label}
        {required ? <span className="text-[#00D4FF]"> *</span> : null}
        <textarea
          {...textareaProps}
          name={name}
          required={required}
          className={fieldClass}
          rows={props.rows ?? 5}
        />
      </label>
    );
  }

  const inputProps = {
    ...props,
  } as ComponentPropsWithoutRef<"input"> & {
    label?: string;
    variant?: string;
  };
  delete inputProps.label;
  delete inputProps.variant;

  return (
    <label className="block text-sm font-medium text-[#DCDCDC]">
      {label}
      {required ? <span className="text-[#00D4FF]"> *</span> : null}
      <input
        {...inputProps}
        name={name}
        required={required}
        className={fieldClass}
      />
    </label>
  );
}
