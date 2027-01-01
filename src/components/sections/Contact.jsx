import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaCopy, FaCheck } from 'react-icons/fa';
import { PERSONAL_INFO } from '../../utils/constants';

const ContactSection = styled.section`
  padding: 3.5rem 0 4.5rem;

  @media screen and (min-width: 768px) {
    padding: 7.5rem 0 4rem;
  }
`;

const ContactContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;

  @media screen and (min-width: 768px) {
    grid-template-columns: 1fr 1.3fr;
    column-gap: 4rem;
  }
`;

const ContactInfoList = styled.div`
  display: flex;
  flex-direction: column;
  row-gap: 1.25rem;
`;

const ContactInformation = styled.div`
  display: flex;
  align-items: center;
  gap: 0.85rem;
  background: var(--container-color);
  border: 1px solid var(--surface-outline);
  border-radius: 0.75rem;
  padding: 1rem;
  box-shadow: var(--shadow-light);
  transition: all 0.3s ease;
  position: relative;
  flex-wrap: wrap;

  @media screen and (min-width: 440px) {
    flex-wrap: nowrap;
    gap: 1.25rem;
    padding: 1.25rem;
  }

  &:hover {
    border-color: var(--first-color);
    transform: translateY(-3px);
    box-shadow: var(--shadow-glow);
  }
`;

const ContactIcon = styled.div`
  font-size: 1.35rem;
  color: var(--first-color);
  background: var(--badge-bg);
  width: 44px;
  height: 44px;
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  @media screen and (min-width: 480px) {
    font-size: 1.5rem;
    width: 48px;
    height: 48px;
  }
`;

const ContactTitle = styled.h3`
  font-size: var(--normal-font-size);
  font-weight: var(--font-semi-bold);
  color: var(--title-color);
  margin-bottom: 0.2rem;
`;

const ContactSubtitle = styled.span`
  font-size: var(--small-font-size);
  color: var(--text-color);
  word-break: break-all;
`;

const CopyButton = styled.button`
  margin-left: auto;
  background: var(--badge-bg);
  color: var(--first-color);
  border: 1px solid var(--glass-border);
  padding: 0.4rem 0.75rem;
  border-radius: 0.5rem;
  font-size: var(--smaller-font-size);
  font-weight: var(--font-medium);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  transition: all 0.2s ease;
  flex-shrink: 0;

  &:hover {
    background: var(--first-color);
    color: #ffffff;
  }
`;

const ContactForm = styled.form`
  display: grid;
  row-gap: 1.25rem;
  background: var(--container-color);
  border: 1px solid var(--surface-outline);
  border-radius: 0.75rem;
  padding: 1.25rem;
  box-shadow: var(--shadow-medium);

  @media screen and (min-width: 480px) {
    padding: 1.75rem;
  }
`;

const ContactInputs = styled.div`
  display: grid;
  gap: 1.25rem;

  @media screen and (min-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const ContactContent = styled.div`
  background-color: var(--body-color);
  border: 1px solid var(--surface-outline);
  border-radius: 0.5rem;
  padding: 0.75rem 1rem;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;

  &:focus-within {
    border-color: var(--first-color);
    box-shadow: 0 0 0 3px rgba(74, 108, 247, 0.15);
  }
`;

const ContactLabel = styled.label`
  font-size: var(--smaller-font-size);
  color: var(--first-color);
  font-weight: var(--font-medium);
  display: block;
  margin-bottom: 0.25rem;
`;

const ContactInput = styled.input`
  width: 100%;
  background-color: transparent;
  color: var(--title-color);
  font-family: var(--body-font);
  font-size: var(--normal-font-size);
  border: none;
  outline: none;
`;

const ContactTextarea = styled.textarea`
  width: 100%;
  background-color: transparent;
  color: var(--title-color);
  font-family: var(--body-font);
  font-size: var(--normal-font-size);
  border: none;
  outline: none;
  resize: none;
`;

const FormMessage = styled(motion.div)`
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  font-size: var(--small-font-size);
  font-weight: var(--font-medium);

  &.success {
    background-color: var(--color-success-bg);
    color: var(--color-success-text);
    border: 1px solid var(--color-success-border);
  }

  &.error {
    background-color: var(--color-error-bg);
    color: var(--color-error-text);
    border: 1px solid var(--color-error-border);
  }
`;

const SubmitIcon = styled(motion.span)`
  display: inline-flex;
  align-items: center;
`;

const Contact = () => {
  const prefersReducedMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState(null);
  const [copiedKey, setCopiedKey] = useState(null);
  const isSent = submitMessage?.type === 'success';

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopy = (text, key) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedKey(key);
        setTimeout(() => setCopiedKey(null), 2500);
      }).catch(() => {});
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.honeypot) return;

    setIsSubmitting(true);
    setSubmitMessage(null);

    try {
      const response = await fetch('https://formspree.io/f/xnnbljlo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setSubmitMessage({
          type: 'success',
          text: "Message sent successfully! I'll respond as soon as possible.",
        });
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
          honeypot: '',
        });
        setTimeout(() => setSubmitMessage(null), 5000);
      } else {
        throw new Error('Formspree submission failed');
      }
    } catch {
      setSubmitMessage({
        type: 'error',
        text: 'Failed to send message. Please try again or reach out directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ContactSection id="contact" className="section">
      <h2 className="section__title">Contact Me</h2>
      <span className="section__subtitle">Get in touch for projects & inquiries</span>

      <ContactContainer className="container">
        <ContactInfoList>
          <ContactInformation>
            <ContactIcon>
              <FaPhone />
            </ContactIcon>
            <div>
              <ContactTitle>Phone & WhatsApp</ContactTitle>
              <ContactSubtitle>{PERSONAL_INFO.phone}</ContactSubtitle>
            </div>
            <CopyButton
              type="button"
              onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
              aria-label="Copy phone number"
            >
              {copiedKey === 'phone' ? <><FaCheck /> Copied</> : <><FaCopy /> Copy</>}
            </CopyButton>
          </ContactInformation>

          <ContactInformation>
            <ContactIcon>
              <FaEnvelope />
            </ContactIcon>
            <div>
              <ContactTitle>Email Address</ContactTitle>
              <ContactSubtitle>{PERSONAL_INFO.email}</ContactSubtitle>
            </div>
            <CopyButton
              type="button"
              onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
              aria-label="Copy email address"
            >
              {copiedKey === 'email' ? <><FaCheck /> Copied</> : <><FaCopy /> Copy</>}
            </CopyButton>
          </ContactInformation>

          <ContactInformation>
            <ContactIcon>
              <FaMapMarkerAlt />
            </ContactIcon>
            <div>
              <ContactTitle>Location</ContactTitle>
              <ContactSubtitle>{PERSONAL_INFO.location}</ContactSubtitle>
            </div>
          </ContactInformation>
        </ContactInfoList>

        <ContactForm onSubmit={handleSubmit}>
          <input
            type="text"
            name="honeypot"
            value={formData.honeypot}
            onChange={handleInputChange}
            tabIndex={-1}
            autoComplete="off"
            style={{ display: 'none' }}
          />

          <ContactInputs>
            <ContactContent>
              <ContactLabel htmlFor="contact-name">Your Name</ContactLabel>
              <ContactInput
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="John Doe"
              />
            </ContactContent>

            <ContactContent>
              <ContactLabel htmlFor="contact-email">Email Address</ContactLabel>
              <ContactInput
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="john@example.com"
              />
            </ContactContent>
          </ContactInputs>

          <ContactContent>
            <ContactLabel htmlFor="contact-subject">Subject</ContactLabel>
            <ContactInput
              id="contact-subject"
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              placeholder="Project Proposal / Web Inquiry"
            />
          </ContactContent>

          <ContactContent>
            <ContactLabel htmlFor="contact-message">Message</ContactLabel>
            <ContactTextarea
              id="contact-message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleInputChange}
              required
              placeholder="Tell me about your project or technical requirement..."
            />
          </ContactContent>

          <div>
            <button
              type="submit"
              className="button button--flex"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
              style={{ width: '100%' }}
            >
              {isSubmitting ? 'Sending Message...' : isSent ? 'Message Sent' : 'Send Message'}
              <AnimatePresence mode="wait" initial={false}>
                <SubmitIcon
                  key={isSubmitting ? 'sending' : isSent ? 'sent' : 'ready'}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.7 }}
                  animate={isSubmitting && !prefersReducedMotion
                    ? { opacity: 1, x: [0, 7, 0], y: [0, -3, 0] }
                    : { opacity: 1, x: 0, y: 0, scale: isSent && !prefersReducedMotion ? [0.8, 1.15, 1] : 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.7 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : isSubmitting ? 0.8 : 0.2,
                    repeat: isSubmitting && !prefersReducedMotion ? Infinity : 0,
                  }}
                >
                  {isSent
                    ? <FaCheck className="button__icon" />
                    : <FaPaperPlane className="button__icon" />}
                </SubmitIcon>
              </AnimatePresence>
            </button>
          </div>

          <AnimatePresence>
            {submitMessage && (
              <FormMessage
                key={`${submitMessage.type}-${submitMessage.text}`}
                className={submitMessage.type}
                role={submitMessage.type === 'error' ? 'alert' : 'status'}
                aria-live={submitMessage.type === 'error' ? 'assertive' : 'polite'}
                aria-atomic="true"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              >
                {submitMessage.text}
              </FormMessage>
            )}
          </AnimatePresence>
        </ContactForm>
      </ContactContainer>
    </ContactSection>
  );
};

export default Contact;
