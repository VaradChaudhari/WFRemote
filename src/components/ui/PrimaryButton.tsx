import Link from 'next/link';
import type { ComponentPropsWithoutRef } from 'react';

type CommonProps = {
  className?: string;
  children: React.ReactNode;
};

type ButtonProps = CommonProps &
  Omit<ComponentPropsWithoutRef<'button'>, 'className' | 'children'> & {
    href?: never;
  };

type LinkProps = CommonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, 'className' | 'children'> & {
    href: string;
  };

export default function PrimaryButton(props: ButtonProps | LinkProps) {
  const className = ['btn-primary', props.className].filter(Boolean).join(' ');

  if ('href' in props) {
    const { href, children, className: _className, ...rest } = props;
    return (
      <Link href={href} className={className} {...rest}>
        {children}
      </Link>
    );
  }

  const { children, className: _className, ...rest } = props;
  return (
    <button className={className} {...rest}>
      {children}
    </button>
  );
}

