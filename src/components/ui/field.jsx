"use client";

import { Field as ChakraField } from "@chakra-ui/react";
import * as React from "react";

export const Field = React.forwardRef(function Field(props, ref) {
  const {
    label,
    children,
    helperText,
    errorText,
    optionalText,
    fontSize,
    fontWeight,
    ...rest
  } = props;
  return (
    <ChakraField.Root ref={ref} {...rest}>
      {label && (
        <ChakraField.Label fontSize={fontSize} fontWeight={fontWeight}>
          {label}
          {optionalText && (
            <ChakraField.RequiredIndicator fallback={` ${optionalText}`} />
          )}
        </ChakraField.Label>
      )}
      {children}
      {helperText && (
        <ChakraField.HelperText>{helperText}</ChakraField.HelperText>
      )}
      {errorText && <ChakraField.ErrorText>{errorText}</ChakraField.ErrorText>}
    </ChakraField.Root>
  );
});
