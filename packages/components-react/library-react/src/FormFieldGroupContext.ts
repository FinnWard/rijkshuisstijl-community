/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import { createContext } from 'react';

export interface FormFieldGroupContextValue {
  /** The `name` shared by all options of a `FormFieldCheckboxGroup` or `FormFieldRadioGroup`. */
  name?: string;
}

export const FormFieldGroupContext = createContext<FormFieldGroupContextValue>({});
FormFieldGroupContext.displayName = 'FormFieldGroupContext';
