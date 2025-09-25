import { useEffect, useState } from 'react';
import s from './Toast.module.scss';

interface ToastProps {
  text: string;
  timeout?: number;
}

export default function Toast({ text, timeout = 3000 }: ToastProps) {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setOpen(false), timeout);
    return () => clearTimeout(t);
  }, [timeout]);

  if (!open) return null;

  return <div className={s.toast}>{text}</div>;
}
