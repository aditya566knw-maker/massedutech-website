import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import styles from './Button.module.scss';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline';
type Size = 'sm' | 'md' | 'lg';

interface CommonProps {
  variant?: Variant;
  size?: Size;
  icon?: boolean;
  children: ReactNode;
}

interface ButtonProps extends CommonProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  to?: undefined;
  href?: undefined;
}
interface LinkButtonProps extends CommonProps {
  to: string;
  href?: undefined;
}
interface AnchorButtonProps extends CommonProps {
  href: string;
  to?: undefined;
  external?: boolean;
}

type Props = ButtonProps | LinkButtonProps | AnchorButtonProps;

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, Props>(function Button(
  { variant = 'primary', size = 'md', icon = false, children, ...rest },
  ref
) {
  const className = `${styles.btn} ${styles[variant]} ${styles[size]}`;
  const content = (
    <>
      <span>{children}</span>
      {icon && <ArrowRight size={16} aria-hidden />}
    </>
  );

  if ('to' in rest && rest.to) {
    return (
      <Link to={rest.to} className={className} ref={ref as React.Ref<HTMLAnchorElement>}>
        {content}
      </Link>
    );
  }
  if ('href' in rest && rest.href) {
    const { external, href, ...anchorRest } = rest as AnchorButtonProps;
    return (
      <a
        href={href}
        className={className}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        ref={ref as React.Ref<HTMLAnchorElement>}
        {...anchorRest}
      >
        {content}
      </a>
    );
  }
  return (
    <button className={className} ref={ref as React.Ref<HTMLButtonElement>} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  );
});
