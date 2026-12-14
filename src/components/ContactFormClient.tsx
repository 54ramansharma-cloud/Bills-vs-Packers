'use client';

import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';

export function ContactFormClient() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || 'Submission failed.');
      setSuccess(body.message);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send message.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-4">
      {success && (
        <div className="flex items-start gap-2.5 rounded-xl border border-skylight-400 bg-skylight-50 p-4 text-sm text-navy-900">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-skylight-600" />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-crimson-500/40 bg-crimson-50 p-4 text-sm text-crimson-700">
          {error}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="c-name" className="mb-1 block text-xs font-bold uppercase text-navy-900">
              Name
            </label>
            <input
              id="c-name"
              type="text"
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-sky-200 bg-skylight-50 px-3.5 py-2.5 text-sm text-navy-950 focus:border-navy-700 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="c-email" className="mb-1 block text-xs font-bold uppercase text-navy-900">
              Email
            </label>
            <input
              id="c-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-sky-200 bg-skylight-50 px-3.5 py-2.5 text-sm text-navy-950 focus:border-navy-700 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="c-subject" className="mb-1 block text-xs font-bold uppercase text-navy-900">
            Subject
          </label>
          <input
            id="c-subject"
            type="text"
            required
            minLength={3}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-lg border border-sky-200 bg-skylight-50 px-3.5 py-2.5 text-sm text-navy-950 focus:border-navy-700 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="c-msg" className="mb-1 block text-xs font-bold uppercase text-navy-900">
            Message
          </label>
          <textarea
            id="c-msg"
            rows={5}
            required
            minLength={10}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-lg border border-sky-200 bg-skylight-50 px-3.5 py-2.5 text-sm text-navy-950 focus:border-navy-700 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-lg bg-crimson-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-crimson-700 disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {submitting ? 'Validating...' : 'Submit Inquiry'}
        </button>
      </form>
    </div>
  );
}
