import React from 'react';

export enum ButtonType {
  Number = 'number',
  Operator = 'operator',
  Action = 'action',
  Scientific = 'scientific'
}

export interface CalculatorButton {
  label: string;
  value: string;
  type: ButtonType;
  icon?: React.ReactNode; // For using Lucide icons if needed
  doubleWidth?: boolean;
}

export type Operation = '+' | '-' | '*' | '/' | '%' | null;