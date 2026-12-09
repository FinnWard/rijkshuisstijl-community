/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import { FormFieldErrorMessage as UtrechtFormFieldErrorMessage } from '@utrecht/component-library-react';
import clsx from 'clsx';
import { type ComponentProps } from 'react';

export type { FormFieldErrorMessageProps } from '@utrecht/component-library-react';

export const FormFieldErrorMessage = ({
  className,
  ...restProps
}: ComponentProps<typeof UtrechtFormFieldErrorMessage>) => (
  <UtrechtFormFieldErrorMessage className={clsx('rhc-form-field-error-message', className)} {...restProps} />
);

FormFieldErrorMessage.displayName = 'FormFieldErrorMessage';
