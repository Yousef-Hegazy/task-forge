"use client";

import {
  Button,
  FieldError,
  InputGroup,
  Label,
  TextField,
} from "@heroui/react";
import { Eye, EyeClosed } from "lucide-react";
import { useState } from "react";
import { Controller, ControllerProps, FieldValues } from "react-hook-form";

interface ControlledInputProps<T extends FieldValues>
  extends Omit<ControllerProps<T>, "render"> {
  label?: string;
  placeholder?: string;
}

const PasswordInput = <T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
}: ControlledInputProps<T>) => {
  const [showPassword, setShowPassword] = useState(false);
  const displayLabel = label || name;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { error, invalid } }) => (
        <TextField isInvalid={invalid}>
          <Label className="capitalize">{displayLabel}</Label>
          <InputGroup className="rounded-md">
            <InputGroup.Input
              {...field}
              className="placeholder:text-default-foreground w-full rounded-md"
              type={showPassword ? "text" : "password"}
              placeholder={placeholder}
            />
            <InputGroup.Suffix className="pr-0">
              <Button
                isIconOnly
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                size="sm"
                variant="ghost"
                onPress={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeClosed /> : <Eye />}
              </Button>
            </InputGroup.Suffix>
          </InputGroup>

          {invalid && <FieldError>{error?.message}</FieldError>}
        </TextField>
      )}
    />
  );
};

export default PasswordInput;
