import React, { useRef, useState } from 'react';
import { telHref } from '../lib/format';
import { config } from '../lib/config/index.js';
import { submitLead } from '../lib/data/leads';
import { useContent } from '../contexts/ContentProvider.jsx';
import ContentStatus from './ContentStatus.jsx';
import { track, toProp } from '../lib/analytics/umami.js';

const EMPTY_FORM = { name: '', phone: '', email: '', location: '', message: '' };

// The same rules as the database (supabase/migrations/20261129174554_lead_field_limits.sql, #128, #35, #36).
// The form may be stricter (two words in the name), never looser: the database must never refuse what the form allows.
const NAME_MAX = 100;
const EMAIL_MAX = 254;
const PHONE_MAX = 20;
const MESSAGE_MAX = 2000;
const NAME_RE = /^[\p{L}\s'\u2019.,-]+$/u;                         // letters in any language, spaces, ' ’ . , -
const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const PHONE_RE = /^[0-9+().\s-]{7,20}$/;                      // the same rule as the event kit's registrations
const MESSAGE_BAD_RE = /[<>\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/; // < > and control characters (new lines are fine)

function validate(values) {
	const errors = {};
	const name = values.name.trim();
	const email = values.email.trim();
	const phone = values.phone.trim();
	const message = values.message.trim();

	const nameParts = name.split(/\s+/).filter(Boolean);
	if (nameParts.length < 2) {
		errors.name = 'Please enter your first and last name.';
	} else if (name.length > NAME_MAX) {
		errors.name = `Please keep your name under ${NAME_MAX} characters.`;
	} else if (!NAME_RE.test(name)) {
		errors.name = 'Please use letters only (spaces, apostrophes and hyphens are fine).';
	}

	if (email && (email.length > EMAIL_MAX || !EMAIL_RE.test(email))) {
		errors.email = 'Please enter a valid email address, like name@example.com.';
	}

	if (phone && !PHONE_RE.test(phone)) {
		errors.phone = 'Please enter a phone number: 7 to 20 digits, spaces, + ( ) . or -.';
	}

	if (!values.location) {
		errors.location = 'Please select a location.';
	}

	if (!message) {
		errors.message = 'Please tell us how we can help.';
	} else if (message.length > MESSAGE_MAX) {
		errors.message = `Please keep your message under ${MESSAGE_MAX} characters.`;
	} else if (MESSAGE_BAD_RE.test(message)) {
		errors.message = 'Please remove the < and > signs from your message.';
	}

	if (!phone && !email) {
		errors.contact = 'Please provide a phone number or email so we can reach you.';
	}

	return errors;
}

export default function ContactForm() {
	const [form, setForm] = useState(EMPTY_FORM);
	const [status, setStatus] = useState('idle'); // idle | submitting | success | error
	const [errors, setErrors] = useState({});
	const content = useContent();                 // the locations for the dropdown
	const started = useRef(false);                // form_start sent yet? remembered between renders, no re-render

	const handleChange = (e) => {
		if (!started.current) {                   // first input in this form view
			started.current = true;
			track('form_start', { form: 'contact' });
		}
		const { name, value } = e.target;
		setForm((prev) => ({ ...prev, [name]: value }));
		setErrors((prev) => {
			if (!prev[name] && !((name === 'phone' || name === 'email') && prev.contact)) return prev;
			const next = { ...prev };
			delete next[name];
			if (name === 'phone' || name === 'email') delete next.contact;
			return next;
		});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		const validationErrors = validate(form);
		setErrors(validationErrors);
		if (Object.keys(validationErrors).length > 0) {
			// one event per failed field, so no field hides another
			for (const field of Object.keys(validationErrors)) {
				track('form_error', { form: 'contact', reason: 'validation', field });
			}
			return;
		}

		setStatus('submitting');

		const { error } = await submitLead({
			name: form.name.trim(),
			phone: form.phone.trim() || null,
			email: form.email.trim() || null,
			location: form.location || null,
			message: form.message.trim() || null,
			source: 'contact-page',
		});

		if (error) {
			// an error with a code (e.g. 23514 a rule, 23503 the location, 42501 no permission) = the database
			// refused it (rejected); no code = no answer at all (network). Either way the guest sees the phone number.
			track('form_error', { form: 'contact', reason: error.code ? 'rejected' : 'network' });
			setStatus('error');
			return;
		}

		// the dropdown's value is the office name; the event needs its id
		// locations is declared further down; that's fine, because handleSubmit only runs after the form has rendered
		const office = locations.find((loc) => loc.name === form.location)?.id;
		track('form_submit', { form: 'contact', office: toProp(office) });
		setStatus('success');
		setForm(EMPTY_FORM);
	};

	if (status === 'success') {
		return (
			<div className="callout">
				<p>Thanks — we&rsquo;ve got your message and will be in touch soon.</p>
			</div>
		);
	}

	// The dropdown needs the locations, and with the database down the form
	// couldn't save anyway: show the loading / failure state with the phone instead.
	if (content.status !== 'ready') {
		return <ContentStatus status={content.status} />;
	}
	const locations = content.content.locations;

	return (
		<form onSubmit={handleSubmit} className="contact-form" noValidate>
			<div className="form-row">
				<label htmlFor="name">Name</label>
				<input id="name" name="name" type="text" maxLength={NAME_MAX} value={form.name} onChange={handleChange} />
				{errors.name && <p className="form-error">{errors.name}</p>}
			</div>
			<div className="form-row">
				<label htmlFor="phone">Phone</label>
				<input id="phone" name="phone" type="tel" maxLength={PHONE_MAX} value={form.phone} onChange={handleChange} />
				{errors.phone && <p className="form-error">{errors.phone}</p>}
				{errors.contact && <p className="form-error">{errors.contact}</p>}
			</div>
			<div className="form-row">
				<label htmlFor="email">Email</label>
				<input id="email" name="email" type="email" maxLength={EMAIL_MAX} value={form.email} onChange={handleChange} />
				{errors.email && <p className="form-error">{errors.email}</p>}
				{errors.contact && <p className="form-error">{errors.contact}</p>}
			</div>
			<div className="form-row">
				<label htmlFor="location">Preferred location</label>
				<select id="location" name="location" value={form.location} onChange={handleChange}>
					<option value="">Select a location</option>
					{locations.map((loc) => (
						<option key={loc.id} value={loc.name}>{loc.name}</option>
					))}
				</select>
				{errors.location && <p className="form-error">{errors.location}</p>}
			</div>
			<div className="form-row">
				<label htmlFor="message">How can we help?</label>
				<textarea
					id="message"
					name="message"
					value={form.message}
					onChange={handleChange}
					rows={4}
					maxLength={MESSAGE_MAX}
					aria-describedby="message-count"
				/>
				<p id="message-count" className="field-hint">
					{form.message.length} / {MESSAGE_MAX}
				</p>
				{errors.message && <p className="form-error">{errors.message}</p>}
				<p className="field-hint">
					Please don&rsquo;t include medical or symptom details here — we&rsquo;ll go over that
					when we call you back.
				</p>
			</div>

			{status === 'error' && (
				<p className="form-error">
					We're sorry — something went wrong and we couldn't save your message. Please call us at{' '}
					<a
						href={telHref(config.contact?.fallback_phone)}
						data-umami-event="call_click"
						data-umami-event-location="failure_message"
					>
						{config.contact?.fallback_phone}
					</a>{' '}
					instead.
				</p>
			)}

			<button type="submit" className="btn" disabled={status === 'submitting'}>
				{status === 'submitting' ? 'Sending…' : 'Send message'}
			</button>
		</form>
	);
}
