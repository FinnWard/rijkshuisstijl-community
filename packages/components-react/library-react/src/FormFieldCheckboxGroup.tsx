/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import { CheckboxGroup } from '@rijkshuisstijl-community/checkbox-group-react/no-side-effects';
import { type FormFieldProps } from '@utrecht/component-library-react';
import clsx from 'clsx';
import { Children, PropsWithChildren, ReactNode, Ref, useId } from 'react';
import { FormField } from './FormField';
import { FormFieldGroupContext } from './FormFieldGroupContext';

export interface FormFieldCheckboxGroupProps extends FormFieldProps {
  errorMessage?: string;
  status?: string;
  description?: ReactNode;
  label?: ReactNode;
  /**
   * The `name` shared by all options in the group. Options without their own `name` use this one.
   * Defaults to a generated unique name.
   */
  name?: string;
  ref?: Ref<HTMLDivElement>;
}

const hasManyChildren = (children: ReactNode) => {
  return Children.count(children) > 1;
};

export const FormFieldCheckboxGroup = ({
  ref,
  label,
  description,
  errorMessage,
  input,
  status,
  invalid,
  dir,
  name,
  children,
  ...restProps
}: PropsWithChildren<FormFieldCheckboxGroupProps>) => {
  const id = useId();
  const descriptionId = useId();
  const statusId = useId();
  const errorMessageId = useId();
  const generatedName = useId();
  const groupName = name ?? generatedName;

  const inputComponent: ReactNode = (
    <div className="utrecht-form-field__input">
      <CheckboxGroup
        dir={dir}
        id={id}
        role={hasManyChildren(children) ? 'group' : undefined}
        aria-describedby={
          clsx({
            [descriptionId]: description,
            [errorMessageId]: invalid && errorMessage,
            [statusId]: status,
          }) || undefined
        }
      >
        <FormFieldGroupContext.Provider value={{ name: groupName }}>{children}</FormFieldGroupContext.Provider>
      </CheckboxGroup>
    </div>
  );

  return (
    <FormField
      description={description}
      descriptionId={descriptionId}
      dir={dir}
      errorMessage={errorMessage}
      errorMessageId={errorMessageId}
      id={id}
      invalid={invalid}
      label={label}
      ref={ref}
      status={status}
      statusId={statusId}
      {...restProps}
      input={input ?? inputComponent}
    />
  );
};

FormFieldCheckboxGroup.displayName = 'FormFieldCheckboxGroup';
