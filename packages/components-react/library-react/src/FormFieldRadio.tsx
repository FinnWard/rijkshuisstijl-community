/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import { Radio, RadioProps } from '@rijkshuisstijl-community/radio-react/no-side-effects';
import clsx from 'clsx';
import { ReactNode, Ref, useContext, useId } from 'react';
import { FormField } from './FormField';
import { FormFieldGroupContext } from './FormFieldGroupContext';

export interface FormFieldRadioProps extends RadioProps {
  errorMessage?: string;
  radioRef?: Ref<HTMLInputElement>;
  status?: ReactNode;
  description?: ReactNode;
  input?: ReactNode;
  inputInvalid?: boolean;
  label: ReactNode;
  type?: string;
  defaultValue?: string;
  ref?: Ref<HTMLDivElement>;
}

export const FormFieldRadio = ({
  ref,
  label,
  description,
  errorMessage,
  radioRef,
  status,
  invalid,
  inputInvalid,
  input,
  dir,
  name,
  ...restProps
}: FormFieldRadioProps) => {
  const group = useContext(FormFieldGroupContext);
  const id = useId();
  const descriptionId = useId();
  const statusId = useId();
  const errorMessageId = useId();

  const inputComponent: ReactNode = (
    <div className="utrecht-form-field__input rhc-form-field-radio-option__input">
      <Radio
        dir={dir}
        id={id}
        invalid={inputInvalid || invalid}
        name={name ?? group.name}
        ref={radioRef}
        aria-describedby={
          clsx({
            [descriptionId]: description,
            [errorMessageId]: invalid,
            [statusId]: status,
          }) || undefined
        }
        className={clsx({
          'utrecht-radio-button--html-radio-button-rtl': dir === 'rtl',
        })}
        {...restProps}
      />
    </div>
  );
  return (
    // The other props belong to the radio input, so they are not passed on to the form field wrapper.
    <FormField
      className={clsx('utrecht-form-field utrecht-form-field--radio rhc-radio', restProps.className)}
      description={description}
      descriptionId={descriptionId}
      dir={dir}
      errorMessage={errorMessage}
      errorMessageId={errorMessageId}
      id={id}
      input={input ?? inputComponent}
      invalid={invalid}
      label={label}
      ref={ref}
      status={status}
      statusId={statusId}
    />
  );
};

FormFieldRadio.displayName = 'FormFieldRadio';
