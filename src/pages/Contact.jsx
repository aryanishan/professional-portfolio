import { useState } from 'react';
import { Mail, Linkedin, Github, Send, Phone } from 'lucide-react';
import { profile } from '../data/portfolio';
import { Eyebrow } from '../components/UI';
import ScrollReveal from '../components/ScrollReveal';
import Seo from '../components/Seo';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (submitted) return;

    if (!form.name.trim() || !form.message.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) {
      setStatus({ type: 'error', text: 'Please enter your name, a valid email, and a message.' });
      return;
    }

    setLoading(true);
    setStatus({ type: '', text: '' });

    try {
      const base = (import.meta.env.VITE_API_BASE_URL || '').trim() || (import.meta.env.DEV ? 'http://localhost:5000' : '');
      const response = await fetch(`${base}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          message: `${form.subject ? `Subject: ${form.subject}\n\n` : ''}${form.message}`,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setStatus({ type: 'success', text: 'Message sent successfully!' });
      setForm({ name: '', email: '', subject: '', message: '' });
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setStatus({ type: 'error', text: err.message || 'Unable to send your message right now.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Seo title="Contact" description="Contact Aryan Gupta." />
      <section className="contact-page">
        <ScrollReveal>
          <div>
            <Eyebrow>Let's connect</Eyebrow>
            <h1>Get In <em>Touch</em></h1>
            <p>Have a project in mind, a question, or an opportunity? Feel free to reach out.</p>
            <div className="contact-list">
              <a href={`mailto:${profile.email}`}>
                <Mail />
                <span>
                  <small>Email</small>
                  {profile.email}
                </span>
              </a>
              <a href={`tel:${profile.phone}`}>
                <Phone />
                <span>
                  <small>Phone</small>
                  {profile.phone}
                </span>
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin />
                <span>
                  <small>LinkedIn</small>
                  /in/aryan-gupta-ag01
                </span>
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github />
                <span>
                  <small>GitHub</small>
                  github.com/aryanishan
                </span>
              </a>
            </div>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <form className="form-card" onSubmit={submit}>
            <label>
              Name
              <input name="name" value={form.name} onChange={change} placeholder="Your name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com" required />
            </label>
            <label>
              Subject
              <input name="subject" value={form.subject} onChange={change} placeholder="What is this about?" />
            </label>
            <label>
              Message
              <textarea name="message" value={form.message} onChange={change} placeholder="Your message..." required minLength="10" />
            </label>
            {status.text && (
              <p className={status.type === 'error' ? 'form-error' : 'form-success'}>{status.text}</p>
            )}
            <button className="button" disabled={loading || submitted}>
              {loading ? 'Sending...' : <><Send size={15} /> Send Message</>}
            </button>
          </form>
        </ScrollReveal>
      </section>
    </>
  );
}
