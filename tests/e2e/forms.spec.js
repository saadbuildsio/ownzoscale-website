import { test, expect } from '@playwright/test';
import { skipCookies } from './pages.js';

// Netlify receives the real POST only on the live site, so here we catch it and check what would be sent.
const catchPost = async (page, status = 200) => {
  const sent = [];
  await page.route('**/', (route) => {
    if (route.request().method() !== 'POST') return route.continue();
    sent.push(new URLSearchParams(route.request().postData()));
    return route.fulfill({ status, body: 'ok' });
  });
  return sent;
};

test.describe('enquiry form', () => {
  test.beforeEach(async ({ page }) => skipCookies(page));

  test('is set up for Netlify Forms with spam protection', async ({ page }) => {
    await page.goto('/contact/');
    const form = page.locator('form[name="enquiry"]');
    await expect(form).toHaveAttribute('data-netlify', 'true');
    await expect(form).toHaveAttribute('netlify-honeypot', 'bot-field');
    await expect(form).toHaveAttribute('action', '/thank-you');
    await expect(form.locator('input[name="form-name"]')).toHaveValue('enquiry');
    await expect(form.locator('input[name="bot-field"]')).toBeHidden();
  });

  test('shows friendly messages for missing fields and does not send', async ({ page }) => {
    const sent = await catchPost(page);
    await page.goto('/contact/');
    await page.getByRole('button', { name: 'Send My Enquiry' }).click();
    for (const msg of ['Please add your name.', 'Please add your email so we can reply.', 'Please add your business name.', 'Please pick at least one option, or choose Not sure yet.', 'Please tell us a little about your project.']) {
      await expect(page.getByText(msg)).toBeVisible();
    }
    await expect(page.locator('#f-name')).toBeFocused();
    await expect(page.locator('#f-name')).toHaveAttribute('aria-invalid', 'true');
    expect(sent).toHaveLength(0);
  });

  test('catches a wrong email and clears the message once fixed', async ({ page }) => {
    await page.goto('/contact/');
    await page.fill('#f-email', 'saad@gmail');
    await page.getByRole('button', { name: 'Send My Enquiry' }).click();
    await expect(page.getByText('Please check your email address.')).toBeVisible();
    await page.fill('#f-email', 'saad@gmail.com');
    await expect(page.getByText('Please check your email address.')).toHaveCount(0);
  });

  test('sends everything and goes to the thank-you page', async ({ page }) => {
    const sent = await catchPost(page);
    await page.goto('/contact/');
    await page.fill('#f-name', 'Test Person');
    await page.fill('#f-email', 'test@example.com');
    await page.fill('#f-biz', 'Test & Co');
    await page.fill('#f-web', 'example.com');
    const form = page.locator('form[name="enquiry"]');
    await form.getByText('AI Ads & Creative Production').click();
    await form.getByText('AI Automation & Agents', { exact: true }).click();
    await page.fill('#f-sell', 'Vitamin C serum');
    await page.selectOption('#f-freq', 'Ongoing (every month)');
    await page.selectOption('#f-script', 'No, I need help with it');
    await page.selectOption('#f-budget', '$1,000–$2,500');
    await form.getByText('WhatsApp', { exact: true }).click();
    await page.fill('#f-details', 'We sell skincare and need ads.');
    await page.getByRole('button', { name: 'Send My Enquiry' }).click();
    await expect(page).toHaveURL(/\/thank-you/);
    expect(sent).toHaveLength(1);
    const d = sent[0];
    expect(d.get('form-name')).toBe('enquiry');
    expect(d.get('name')).toBe('Test Person');
    expect(d.get('email')).toBe('test@example.com');
    expect(d.get('business')).toBe('Test & Co');
    expect(d.get('services')).toBe('AI Ads & Creative Production, AI Automation & Agents');
    expect(d.get('product')).toBe('Vitamin C serum');
    expect(d.get('project_type')).toBe('Ongoing (every month)');
    expect(d.get('script')).toBe('No, I need help with it');
    expect(d.get('budget')).toBe('$1,000–$2,500');
    expect(d.get('contact_preference')).toBe('WhatsApp');
    expect(d.get('bot-field')).toBe('');
    expect(d.get('subject')).toContain('New enquiry');
  });

  test('shows the error message with WhatsApp if sending fails, and keeps what was typed', async ({ page }) => {
    await catchPost(page, 500);
    await page.goto('/contact/?service=not-sure');
    await page.fill('#f-name', 'A');
    await page.fill('#f-email', 'a@b.co');
    await page.fill('#f-biz', 'B');
    await page.fill('#f-details', 'C');
    await page.getByRole('button', { name: 'Send My Enquiry' }).click();
    const err = page.locator('.form-error');
    await expect(err).toBeVisible();
    await expect(err.getByRole('link', { name: 'message us on WhatsApp' })).toHaveAttribute('href', /wa\.me/);
    await expect(page).toHaveURL(/\/contact/);
    await expect(page.locator('#f-name')).toHaveValue('A');
    await expect(page.getByRole('button', { name: 'Send My Enquiry' })).toBeEnabled();
  });

  test('a strange link does not break the form', async ({ page }) => {
    await page.goto('/contact/?service=hack&tier=%3Cb%3Ehi%3C/b%3E');
    await expect(page.locator('input[name="services"]:checked')).toHaveCount(0);
    await expect(page.locator('#f-details')).toHaveValue("I'm interested in the Bhib option.\n\n");
  });
});

test.describe('no separate consultation booking', () => {
  test.beforeEach(async ({ page }) => skipCookies(page));
  test('no Book a Consultation buttons anywhere, only the contact form', async ({ page }) => {
    for (const path of ['/', '/services/ai-automation/', '/pricing/', '/contact/']) {
      await page.goto(path);
      await expect(page.getByRole('link', { name: /Book a Consultation/i })).toHaveCount(0);
      expect(await page.locator('a[href*="book-a-consultation"]').count()).toBe(0);
    }
  });
  test('contact form asks for an optional WhatsApp number and sends it', async ({ page }) => {
    const sent = await catchPost(page);
    await page.goto('/contact/');
    await expect(page.locator('label[for="f-phone"]')).toContainText('WhatsApp number');
    await expect(page.locator('#f-phone')).not.toHaveAttribute('required', '');
    await page.fill('#f-name', 'Test');
    await page.fill('#f-email', 'test@example.com');
    await page.fill('#f-phone', '+44 7700 900123');
    await page.fill('#f-biz', 'Biz');
    await page.locator('input[name="services"][data-slug="short-form-video-editing"]').check();
    await page.fill('#f-details', 'Need help with ads');
    await page.getByRole('button', { name: /Send My Enquiry/ }).click();
    await expect(page).toHaveURL(/\/thank-you/);
    expect(sent[0].get('phone')).toBe('+44 7700 900123');
  });

  test('AI Ads questions show only when AI Ads is ticked, and are required then', async ({ page }) => {
    const sent = await catchPost(page);
    await page.goto('/contact/');
    const box = page.locator('.ads-q');
    await expect(box).toBeHidden();
    await page.fill('#f-name', 'Test');
    await page.fill('#f-email', 'test@example.com');
    await page.fill('#f-biz', 'Biz');
    await page.fill('#f-details', 'Need ads');
    await page.locator('input[data-slug="ai-ads"]').check();
    await expect(box).toBeVisible();
    await page.getByRole('button', { name: /Send My Enquiry/ }).click();
    await expect(page.getByText('Please tell us what you sell.')).toBeVisible();
    expect(sent).toHaveLength(0);
    await page.locator('input[data-slug="ai-ads"]').uncheck();
    await expect(box).toBeHidden();
    await page.locator('input[data-slug="short-form-video-editing"]').check();
    await page.getByRole('button', { name: /Send My Enquiry/ }).click();
    await expect(page).toHaveURL(/\/thank-you/);
    expect(sent[0].get('product')).toBeNull();
  });

  test('AI Ads link opens the form with the AI Ads questions showing', async ({ page }) => {
    await page.goto('/contact/?service=ai-ads');
    await expect(page.locator('.ads-q')).toBeVisible();
    await expect(page.locator('#f-script option')).toHaveText(['Choose one', 'Yes, I have my own script', 'No, I need help with it']);
  });
});
