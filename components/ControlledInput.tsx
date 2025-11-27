"use client";

import { FieldError, Input, Label, TextField } from "@heroui/react";
import { Controller, ControllerProps, FieldValues } from "react-hook-form";

interface ControlledInputProps<T extends FieldValues>
  extends Omit<ControllerProps<T>, "render"> {
  label?: string;
  type?: string;
  placeholder?: string;
}

const ControlledInput = <T extends FieldValues>({
  control,
  name,
  label,
  type = "text",
  placeholder,
}: ControlledInputProps<T>) => {
  const displayLabel = label || name;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { error, invalid } }) => (
        <TextField isInvalid={invalid}>
          <Label className="capitalize">{displayLabel}</Label>
          <Input
            {...field}
            type={type}
            placeholder={placeholder}
            className="placeholder:text-default-foreground rounded-md"
          />

          {invalid && <FieldError>{error?.message}</FieldError>}
        </TextField>
      )}
    />
  );
};

export default ControlledInput;
