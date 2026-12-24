import type { ProjectCategory, ProjectItem } from '../data/portfolioData';

export interface ContactInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactInput, string>>;
}

export const CONTACT_LIMITS = {
  maxName: 80,
  maxEmail: 254,
  maxMessage: 2000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function validateContactForm(input: ContactInput): ContactValidationResult {
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();
  const errors: Partial<Record<keyof ContactInput, string>> = {};

  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length > CONTACT_LIMITS.maxName) {
    errors.name = `Please keep your name under ${CONTACT_LIMITS.maxName} characters.`;
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email) || email.length > CONTACT_LIMITS.maxEmail) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!message) {
    errors.message = 'Please add a short message about your idea or inquiry.';
  } else if (message.length > CONTACT_LIMITS.maxMessage) {
    errors.message = `Please keep your message under ${CONTACT_LIMITS.maxMessage.toLocaleString()} characters.`;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoUrl(recipient: string, input: ContactInput): string {
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();
  const subject = `Portfolio inquiry from ${name}`;
  const body = `${message}\n\n---\nFrom: ${name}\nReply to: ${email}`;
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function formatContactPlainText(input: ContactInput): string {
  return `Name: ${input.name.trim()}\nEmail: ${input.email.trim()}\n\n${input.message.trim()}`;
}
