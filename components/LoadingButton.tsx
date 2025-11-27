import { Button, ButtonProps, Spinner } from "@heroui/react";
import React from "react";

type Props = {
  isLoading?: boolean;
} & ButtonProps;

const LoadingButton = ({ isLoading, children, ...props }: Props) => {
  return (
    <Button {...props} isPending={isLoading}>
      {({ isPending }) => (
        <>
          {isPending ? <Spinner color="current" size="sm" /> : null}
          {children}
        </>
      )}
    </Button>
  );
};

export default LoadingButton;
