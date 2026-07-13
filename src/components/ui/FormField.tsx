import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import styles from './FormField.module.scss';

interface BaseProps {
  label: string;
  error?: string;
  name: string;
}

type InputProps = BaseProps & InputHTMLAttributes<HTMLInputElement> & { as?: 'input' };
type TextareaProps = BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement> & { as: 'textarea' };
type Props = InputProps | TextareaProps;

export const FormField = forwardRef<HTMLInputElement | HTMLTextAreaElement, Props>(
  function FormField({ label, error, name, ...rest }, ref) {
    const id = `field-${name}`;
    const errorId = error ? `${id}-error` : undefined;

    return (
      <div className={styles.wrap}>
        <label htmlFor={id} className={styles.label}>{label}</label>
        {rest.as === 'textarea' ? (
          <textarea
            id={id}
            name={name}
            ref={ref as React.Ref<HTMLTextAreaElement>}
            aria-invalid={!!error}
            aria-describedby={errorId}
            className={`${styles.input} ${error ? styles.invalid : ''}`}
            rows={5}
            {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : (
          <input
            id={id}
            name={name}
            ref={ref as React.Ref<HTMLInputElement>}
            aria-invalid={!!error}
            aria-describedby={errorId}
            className={`${styles.input} ${error ? styles.invalid : ''}`}
            {...(rest as InputHTMLAttributes<HTMLInputElement>)}
          />
        )}
        {error && <span id={errorId} className={styles.error}>{error}</span>}
      </div>
    );
  }
);
