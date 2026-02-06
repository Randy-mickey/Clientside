# Contact Page Skeleton - Checkpoint List

This document provides an actionable checklist to validate the contact page skeleton against the PRD requirements and page structure specifications.

## Overview
The contact page skeleton includes:
- **H1:** Get in Touch (with introductory text)
- **H2:** Social Media & Links (Instagram, LinkedIn, other profiles with icon placeholders)
- **H2:** Contact Form (Name, Email, Message fields with Send Message CTA)
- **H2:** Optional Footer Elements (quick links to all pages)

---

## ✅ Structure Validation

### HTML Structure
- [ ] **Page matches PRD requirements**
  - [ ] Six-page navigation structure is maintained
  - [ ] Contact page is accessible from all other pages
  - [ ] Page structure aligns with provided content specifications

- [ ] **Semantic HTML elements are correctly used**
  - [ ] `<header>` contains site navigation
  - [ ] `<main>` contains primary page content
  - [ ] `<section>` elements properly group related content
  - [ ] `<footer>` contains quick links and site information
  - [ ] `<form>` element is properly structured for contact form
  - [ ] `<nav>` elements have appropriate `aria-label` attributes
  - [ ] No unnecessary `<div>` elements (only where required for layout)

- [ ] **Headings are present and in logical hierarchy**
  - [ ] H1: "Get in Touch" is present and unique on page
  - [ ] H2: "Social Media & Links" follows H1
  - [ ] H2: "Contact Form / CTA" follows H1
  - [ ] Heading hierarchy is logical (H1 → H2, no skipped levels)
  - [ ] All headings have descriptive `id` attributes for anchor linking

---

## ✅ Content Placeholders

### Hero Section (Get in Touch)
- [ ] **H1 heading is present**
  - [ ] Text: "Get in Touch"
  - [ ] Has `id="contact-heading"` for accessibility
  - [ ] Has `aria-labelledby` on parent section

- [ ] **Introductory text is present**
  - [ ] Paragraph contains: "I'd love to hear from you! Whether you're interested in collaborations, mentorship, or have any questions, feel free to reach out. Let's connect and explore how we can create value together."
  - [ ] Text is wrapped in semantic paragraph tags

### Social Media & Links Section
- [ ] **Section heading (H2) is present**
  - [ ] Text: "Social Media & Links"
  - [ ] Has `id="social-heading"` for accessibility

- [ ] **Introductory text is present**
  - [ ] Paragraph: "Connect with me online:"

- [ ] **Social media links are structured**
  - [ ] Instagram link placeholder is present
    - [ ] Link text: "Instagram: @randymickey_"
    - [ ] Link href points to Instagram URL (https://instagram.com/randymickey_)
    - [ ] Has `target="_blank"` and `rel="noopener noreferrer"`
    - [ ] Has descriptive `aria-label`
  - [ ] LinkedIn link placeholder is present
    - [ ] Link text indicates "Content needed"
    - [ ] Link href is placeholder (`#`)
    - [ ] Has appropriate accessibility attributes
  - [ ] Other profiles placeholder is present
    - [ ] Indicates "Content needed"
    - [ ] Structure allows for future content addition

- [ ] **Icon placeholders are included**
  - [ ] Instagram icon placeholder image path: `images/placeholder-instagram-icon.svg`
  - [ ] LinkedIn icon placeholder image path: `images/placeholder-linkedin-icon.svg`
  - [ ] Other social icon placeholder image path: `images/placeholder-social-icon.svg`
  - [ ] All icons have descriptive `alt` text
  - [ ] All icons have `loading="lazy"` attribute

- [ ] **Social descriptions are present**
  - [ ] Instagram description: "Follow for insights on my entrepreneurship journey, dancing, and personal projects."
  - [ ] LinkedIn description placeholder is indicated (comment or empty)
  - [ ] Other profiles description placeholder is indicated

### Contact Form Section
- [ ] **Section heading (H2) is present**
  - [ ] Text: "Contact Form / CTA"
  - [ ] Has `id="form-heading"` for accessibility

- [ ] **Introductory text is present**
  - [ ] Paragraph: "Have a question or idea? Drop me a message below:"

- [ ] **Form structure is correct**
  - [ ] `<form>` element has `id="contact-form"`
  - [ ] Form has `aria-label` attribute
  - [ ] Form uses `POST` method (or appropriate method for static site)

- [ ] **Name input field is present**
  - [ ] Label: "Name"
  - [ ] Input has `id="contact-name"` and `name="name"`
  - [ ] Input has `type="text"`
  - [ ] Input has `required` attribute
  - [ ] Input has `aria-required="true"`
  - [ ] Input has placeholder text
  - [ ] Error message container (`<span id="name-error">`) is present
  - [ ] Error span has `role="alert"` and `aria-live="polite"`

- [ ] **Email input field is present**
  - [ ] Label: "Email"
  - [ ] Input has `id="contact-email"` and `name="email"`
  - [ ] Input has `type="email"`
  - [ ] Input has `required` attribute
  - [ ] Input has `aria-required="true"`
  - [ ] Input has placeholder text (email format example)
  - [ ] Error message container (`<span id="email-error">`) is present
  - [ ] Error span has `role="alert"` and `aria-live="polite"`

- [ ] **Message textarea field is present**
  - [ ] Label: "Message"
  - [ ] Textarea has `id="contact-message"` and `name="message"`
  - [ ] Textarea has appropriate `rows` attribute (e.g., 5)
  - [ ] Textarea has `required` attribute
  - [ ] Textarea has `aria-required="true"`
  - [ ] Textarea has placeholder text
  - [ ] Error message container (`<span id="message-error">`) is present
  - [ ] Error span has `role="alert"` and `aria-live="polite"`

- [ ] **Submit button is present**
  - [ ] Button text: "Send Message"
  - [ ] Button has `type="submit"`
  - [ ] Button has `id="submit-button"`
  - [ ] Button has appropriate class for styling (`cta-button form-submit`)

- [ ] **Feedback text is present**
  - [ ] Paragraph: "I'll get back to you promptly."
  - [ ] Text is styled appropriately

- [ ] **Form message container is present**
  - [ ] Container has `id="form-message"`
  - [ ] Container has `role="alert"`, `aria-live="polite"`, and `aria-atomic="true"`
  - [ ] Container is ready for success/error message display

### Footer Section
- [ ] **Footer quick links are present**
  - [ ] Link to Homepage (`index.html`)
  - [ ] Link to Childhood (`childhood.html`)
  - [ ] Link to Education (`education.html`)
  - [ ] Link to Skills & Talents (`skills.html`)
  - [ ] Link to Future Aspirations (`aspirations.html`)
  - [ ] Link to Contact (`contact.html`)
  - [ ] All links are in a `<nav>` with `aria-label="Footer navigation"`
  - [ ] Links are in an unordered list (`<ul>`)

- [ ] **Footer icons placeholder is present**
  - [ ] Container `<div class="footer-icons">` is present
  - [ ] Container has `aria-label="Social media links"`
  - [ ] Container is ready for minimalistic footer icons

- [ ] **Copyright information is present**
  - [ ] Text: "© 2026 Randy Muse. All rights reserved."

---

## ✅ Accessibility Basics

- [ ] **Alt text for images**
  - [ ] All placeholder images have descriptive `alt` attributes
  - [ ] Social media icons have appropriate alt text (e.g., "Instagram icon")
  - [ ] No images are missing alt text

- [ ] **Keyboard navigation**
  - [ ] All interactive elements (links, buttons, form inputs) are keyboard accessible
  - [ ] Form fields can be navigated with Tab key
  - [ ] Submit button is keyboard accessible
  - [ ] Skip link is present and functional

- [ ] **ARIA attributes**
  - [ ] Navigation elements have `aria-label` attributes
  - [ ] Form has `aria-label`
  - [ ] Form fields have `aria-required` where needed
  - [ ] Error messages have `role="alert"` and `aria-live` attributes
  - [ ] Form message container has appropriate ARIA attributes
  - [ ] Sections have `aria-labelledby` pointing to their headings

- [ ] **Logical heading structure**
  - [ ] H1 is the main page heading
  - [ ] H2 elements follow H1 (no skipped levels)
  - [ ] Heading IDs are unique and descriptive

- [ ] **Form labels**
  - [ ] All form inputs have associated `<label>` elements
  - [ ] Labels use `for` attribute matching input `id`
  - [ ] Labels are descriptive and clear

---

## ✅ Visual Separation (Minimal CSS)

- [ ] **Sections are visually separated**
  - [ ] Hero section has distinct background/border
  - [ ] Social links section has distinct background/border
  - [ ] Contact form section has distinct background/border
  - [ ] Footer is visually separated from main content

- [ ] **Form elements are visually separated**
  - [ ] Form groups have visible borders or backgrounds
  - [ ] Input fields are visually distinct
  - [ ] Submit button is visually distinct
  - [ ] Error message containers are visible (even if empty)

- [ ] **Spacing is adequate**
  - [ ] Sections have appropriate padding/margin
  - [ ] Form fields have spacing between them
  - [ ] Social media items have spacing between them

- [ ] **Browser preview reflects layout**
  - [ ] Page loads without CSS errors
  - [ ] Sections are clearly distinguishable
  - [ ] Form structure is visible
  - [ ] Footer is visible at bottom

---

## ✅ JavaScript Placeholders

- [ ] **Contact form initialization placeholder is present**
  - [ ] Function `initContactForm()` exists in `script.js`
  - [ ] Function is called in `initInteractions()`
  - [ ] Function checks for form existence before proceeding

- [ ] **Form submission handler placeholder is present**
  - [ ] Event listener for form `submit` event is attached
  - [ ] `preventDefault()` is called (prevents default form submission)
  - [ ] TODO comments indicate where validation will be added
  - [ ] TODO comments indicate where submission handling will be added

- [ ] **Form validation placeholders are indicated**
  - [ ] TODO comments for name validation
  - [ ] TODO comments for email format validation
  - [ ] TODO comments for message validation
  - [ ] TODO comments for error message display

- [ ] **Interactive element placeholders are present**
  - [ ] Real-time validation on input blur is indicated
  - [ ] Error clearing on input is indicated
  - [ ] Success/error message display is indicated
  - [ ] Form reset after submission is indicated

---

## ✅ Responsive Readiness

- [ ] **Sections can scale and stack for mobile**
  - [ ] Form fields are full-width or appropriately sized
  - [ ] Social media items can stack vertically
  - [ ] Footer links can wrap or stack
  - [ ] No fixed widths that would break on small screens

- [ ] **Viewport meta tag is present**
  - [ ] `<meta name="viewport" content="width=device-width, initial-scale=1.0">` is in `<head>`

- [ ] **Navigation is mobile-ready**
  - [ ] Mobile menu toggle button is present
  - [ ] Navigation structure matches other pages

---

## ✅ Integration with Existing Site

- [ ] **Navigation header matches site structure**
  - [ ] Same header structure as other pages
  - [ ] Active link is highlighted (Contact page)
  - [ ] All navigation links are present and correct

- [ ] **Page navigation (Prev/Next) is present**
  - [ ] Previous page link: "← Future Aspirations" (`aspirations.html`)
  - [ ] Next page link: "Home →" (`index.html`)
  - [ ] Links have appropriate `aria-label` attributes

- [ ] **Script and stylesheet links are correct**
  - [ ] `styles.css` is linked
  - [ ] `script.js` is linked
  - [ ] Paths are relative and correct

- [ ] **Meta tags are present**
  - [ ] Page title: "Contact - Randy Muse"
  - [ ] Meta description is present
  - [ ] Open Graph tags are present
  - [ ] Twitter card tags are present

---

## ✅ PRD Compliance

- [ ] **Functional Requirements Met**
  - [ ] Contact page is one of the six required pages
  - [ ] Contact form is present with Name, Email, Message fields
  - [ ] Social media links are present (Instagram, LinkedIn, other)
  - [ ] Contact information structure is in place

- [ ] **Non-Functional Requirements Considered**
  - [ ] Accessibility basics are implemented (alt text, ARIA, keyboard nav)
  - [ ] Semantic HTML is used throughout
  - [ ] Structure is ready for styling and interactivity
  - [ ] No backend functionality is implemented (as per PRD - static site only)

- [ ] **User Flow Support**
  - [ ] Users can navigate to Contact page from other pages
  - [ ] Users can see contact form and social links
  - [ ] Users can navigate back to other pages via footer or navigation

---

## 📝 Notes for Next Steps

### Styling Phase
- Apply full CSS styling to match site design system
- Style form inputs with focus states
- Style social media icons and links
- Add hover effects and transitions
- Ensure responsive design is polished

### Interactivity Phase
- Implement form validation (client-side)
- Add email validation regex
- Implement form submission handler
- Add success/error message display
- Add loading states during submission
- Consider form service integration (Formspree, EmailJS, etc.)

### Content Phase
- Replace LinkedIn placeholder with actual link
- Add other social media profiles as needed
- Replace icon placeholders with actual icon images
- Add footer icons if desired
- Finalize all placeholder text

### Testing Phase
- Test form validation
- Test form submission flow
- Test accessibility with screen readers
- Test keyboard navigation
- Test on multiple devices and browsers
- Validate HTML and CSS

---

## ✅ Summary

**Total Checkpoints:** ~80+ items

**Status:** Skeleton Complete
- ✅ HTML structure is semantic and complete
- ✅ All content placeholders are in place
- ✅ Minimal CSS provides visual separation
- ✅ JavaScript placeholders indicate future functionality
- ✅ Accessibility basics are considered
- ✅ Page is responsive-ready

**Next Phase:** Styling and Interactivity Implementation
