'use client';

import React from 'react';
import style from './Button.module.scss';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'authPrimary' | 'outline' | 'heroBtn';
  icon?: React.ReactNode;
};

export default function Button({
  variant = 'primary',
  icon,
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${style.buttonBase} ${style[variant]} ${className}`}
      {...props}
    >
      {children}
      {icon && <span className={style.icon}>{icon}</span>}
    </button>
  );
}
