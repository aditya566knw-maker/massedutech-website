import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { FormField } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';
import styles from './ContactForm.module.scss';

interface FormState {
  name: string;
  email: string;
  organization: string;
  message: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const initial: FormState = { name: '', email: '', organization: '', message: '' };

function validate(v: FormState): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = 'Please enter your name.';
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Please enter a valid email address.';
  if (!v.organization.trim()) e.organization = 'Please enter your organization.';
  if (v.message.trim().length < 20) e.message = 'Please tell us a bit more (at least 20 characters).';
  return e;
}

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const onChange = (key: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus('loading');
    // Simulated submission — swap for real API/edge function
    await new Promise((r) => setTimeout(r, 900));
    setStatus('success');
    setValues(initial);
  };

  if (status === 'success') {
    return (
      <div className={styles.success} role="status">
        <CheckCircle2 size={40} />
        <h3>Thanks — we will be in touch.</h3>
        <p>A member of our team will reach out within one business day to schedule a demo tailored to your institution.</p>
        <Button variant="outline" size="md" onClick={() => setStatus('idle')}>Send another message</Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={styles.form} noValidate>
      <div className={styles.row}>
        <FormField label="Full name" name="name" value={values.name} onChange={onChange('name')} error={errors.name} autoComplete="name" />
        <FormField label="Work email" name="email" type="email" value={values.email} onChange={onChange('email')} error={errors.email} autoComplete="email" />
      </div>
      <FormField label="Organization" name="organization" value={values.organization} onChange={onChange('organization')} error={errors.organization} autoComplete="organization" />
      <FormField as="textarea" label="How can we help?" name="message" value={values.message} onChange={onChange('message')} error={errors.message} placeholder="Tell us about your institution and what you are hoping to solve." />
      <Button type="submit" variant="secondary" size="lg" disabled={status === 'loading'}>
        {status === 'loading' ? 'Sending…' : 'Send message'}
      </Button>
      <p className={styles.fine}>By submitting, you agree to our <a href="/privacy">privacy policy</a>. We will not share your email.</p>
    </form>
  );
}
