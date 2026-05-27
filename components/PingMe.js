'use client';
import { useState, useEffect } from 'react';
import {
  RiMailLine, RiMapPinLine, RiTimeLine, RiSendPlaneLine,
  RiGithubLine, RiLinkedinLine, RiCheckLine, RiShieldLine,
  RiCloseLine, RiErrorWarningLine,
} from 'react-icons/ri';
import styles from '@/styles/PingMe.module.css';
import Particles from '@/components/Particles';
import emailjs from '@emailjs/browser';

export default function PingMe() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | done
  const [toast, setToast] = useState({ show: false, msg: '', type: 'success' }); // success | error
  const [errors, setErrors] = useState({ name: false, email: false, subject: false, message: false });

  // 1. Initialize EmailJS client-side once upon loading
  useEffect(() => {
    try {
      emailjs.init({
        publicKey: 'faVc8MO9QPImf55aZ',
      });
      console.log('📧 EmailJS initialized successfully on client.');
    } catch (err) {
      console.error('❌ Failed to initialize EmailJS client:', err);
    }
  }, []);

  const triggerToast = (msg, type = 'success') => {
    setToast({ show: true, msg, type });
    // Auto-dismiss after 4 seconds
    const timer = setTimeout(() => {
      setToast(p => ({ ...p, show: false }));
    }, 4000);
    return () => clearTimeout(timer);
  };

  const set = e => {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    // Clear field-level visual error indicator when user types
    if (value.trim() !== '') {
      setErrors(p => ({ ...p, [name]: false }));
    }
  };

  const submit = async e => {
    e.preventDefault();

    // 2. Validate empty fields & whitespace
    const newErrors = {
      name: form.name.trim() === '',
      email: form.email.trim() === '',
      subject: form.subject.trim() === '',
      message: form.message.trim() === '',
    };

    setErrors(newErrors);

    if (newErrors.name || newErrors.email || newErrors.subject || newErrors.message) {
      console.warn('⚠️ Validation failed: Empty fields detected.');
      triggerToast('Please fill out all fields before sending!', 'error');
      return;
    }

    // Basic email regex check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setErrors(p => ({ ...p, email: true }));
      console.warn('⚠️ Validation failed: Invalid email format.');
      triggerToast('Please enter a valid email address!', 'error');
      return;
    }

    setStatus('loading');

    // 3. Prepare template variables matching expected EmailJS template
    const templateParams = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    };

    // 4. Detailed console debugging logs
    console.group('📧 EmailJS Transmission Debugging');
    console.log('Service ID:', 'service_ftkesui');
    console.log('Template ID:', 'template_thicyps');
    console.log('Public Key:', 'faVc8MO9QPImf55aZ');
    console.log('Payload Variables sent:', templateParams);
    console.groupEnd();

    try {
      // 5. Send transaction using robust send SDK call
      const res = await emailjs.send(
        'service_ftkesui',
        'template_f5neu8q',
        templateParams,
        'faVc8MO9QPImf55aZ'
      );

      console.log('✅ EmailJS Response status:', res.status, res.text);
      
      setStatus('done');
      triggerToast('Transmission received! Message sent successfully.', 'success');

      // Reset form variables
      setTimeout(() => {
        setStatus('idle');
        setForm({ name: '', email: '', subject: '', message: '' });
      }, 5000);

    } catch (err) {
      // 6. Production-ready structured error handling and dashboard alerts
      console.group('❌ EmailJS Send Failure');
      console.error('Error Code/Status:', err?.status || 'Unknown');
      console.error('Error Text/Response:', err?.text || 'No text response');
      console.error('Raw Error Object:', err);
      console.groupEnd();

      const errMsg = err?.text 
        ? `Failed: ${err.text} (Status ${err.status})` 
        : 'Failed to send transmission. Please check your credentials.';

      setStatus('idle');
      triggerToast(errMsg, 'error');
    }
  };

  return (
    <section id="ping" className="section">
      <Particles />
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <span className="section-label">Contact</span>
          <h2 className="section-title">
            <span className="grad">Ping Me</span>
          </h2>
          <p className={styles.sub}>
            Open to frontend contracts, MERN stack projects, and full-time roles.<br />
            I respond within 24 hours — guaranteed.
          </p>
        </div>

        <div className={styles.layout}>
          {/* Left: info */}
          <div className={styles.infoCol}>
            {/* Status */}
            <div className={styles.statusCard}>
              <div className={styles.statusRow}>
                <RiShieldLine size={18} color="var(--c-primary)" />
                <div>
                  <div className={styles.statusTitle}>Currently available</div>
                  <div className={styles.statusDesc}>Open to freelance, contract, and full-time</div>
                </div>
              </div>
              <span className={styles.greenDot} />
            </div>

            {/* Contact lines */}
            <div className={styles.contactCard}>
              {[
                { icon: RiMailLine,    label: 'Email',        val: 'akileswaran@dev.com', href: 'mailto:akileswaran@dev.com' },
                { icon: RiMapPinLine,  label: 'Location',     val: 'Chennai, Tamil Nadu (IST)', href: null },
                { icon: RiTimeLine,    label: 'Response time',val: '< 24 hours', href: null },
              ].map(({ icon: Icon, label, val, href }) => (
                <div key={label} className={styles.contactRow}>
                  <span className={styles.contactIcon}><Icon size={15} /></span>
                  <div className={styles.contactInfo}>
                    <span className={styles.contactLabel}>{label}</span>
                    {href
                      ? <a href={href} className={styles.contactVal}>{val}</a>
                      : <span className={styles.contactVal}>{val}</span>
                    }
                  </div>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className={styles.socialsCard}>
              <div className={styles.socialsLabel}>Find me online</div>
              {[
                { icon: RiGithubLine,   href: 'https://github.com',   label: 'GitHub',   handle: '/akileswaran'    },
                { icon: RiLinkedinLine, href: 'https://www.linkedin.com/in/akileswaran-dev/', label: 'LinkedIn', handle: '/in/akileswaran-dev' },
              ].map(({ icon: Icon, href, label, handle }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={styles.socialRow}>
                  <span className={styles.socialIcon}><Icon size={16} /></span>
                  <span className={styles.socialHandle}>{label}<span>{handle}</span></span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className={styles.formCard}>
            {status === 'done' ? (
              <div className={styles.success}>
                <span className={styles.successIcon}><RiCheckLine size={26} /></span>
                <h3>Transmission received</h3>
                <p className={styles.successSub}>{'>'} Message encrypted and delivered. I'll respond within 24h.</p>
              </div>
            ) : (
              <form className={styles.form} onSubmit={submit} noValidate>
                <div className={styles.formTop}>
                  <span className={styles.formLabel}>{'// '} Send a message</span>
                </div>

                <div className={styles.row2}>
                  <div className={styles.field}>
                    <label htmlFor="name" className={styles.label}>Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                      style={errors.name ? { borderColor: 'var(--c-red)' } : {}}
                      placeholder="Your name"
                      value={form.name}
                      onChange={set}
                      disabled={status === 'loading'}
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="email" className={styles.label}>Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                      style={errors.email ? { borderColor: 'var(--c-red)' } : {}}
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={set}
                      disabled={status === 'loading'}
                      required
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="subject" className={styles.label}>Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    className={`${styles.input} ${errors.subject ? styles.inputError : ''}`}
                    style={errors.subject ? { borderColor: 'var(--c-red)' } : {}}
                    placeholder="Project, MERN dev, or just hello"
                    value={form.subject}
                    onChange={set}
                    disabled={status === 'loading'}
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="message" className={styles.label}>Message</label>
                  <textarea
                    id="message"
                    name="message"
                    className={`${styles.input} ${styles.textarea}`}
                    style={errors.message ? { borderColor: 'var(--c-red)' } : {}}
                    placeholder="Tell me about your project or opportunity..."
                    rows={6}
                    value={form.message}
                    onChange={set}
                    disabled={status === 'loading'}
                    required
                  />
                </div>

                <button type="submit" className={styles.sendBtn} disabled={status === 'loading'}>
                  {status === 'loading'
                    ? <><span className={styles.spinner} /> Encrypting &amp; Sending...</>
                    : <><RiSendPlaneLine size={15} /> Send Message</>
                  }
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* 8. Success and Failure Sliding Toast Notifications */}
      {toast.show && (
        <div className={`${styles.toast} ${toast.type === 'success' ? styles.successToast : styles.errorToast}`} role="alert">
          <span className={toast.type === 'success' ? styles.toastIconSuccess : styles.toastIconError}>
            {toast.type === 'success' ? <RiCheckLine size={18} /> : <RiErrorWarningLine size={18} />}
          </span>
          <span>{toast.msg}</span>
        </div>
      )}
    </section>
  );
}
