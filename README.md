# Emilia’s Della Roma

A responsive, mobile-first demo website for an Italian restaurant chain, with branch search, table booking and newsletter sign-up.

**Live demo:** [emilias-della-roma.netlify.app](https://emilias-della-roma.netlify.app)

## Table of Contents

- [Features](#features)
- [Technologies](#technologies)
- [Getting Started](#getting-started)
- [Running Tests](#running-tests)
- [Deployment](#deployment)

## Features

- Branch search by city name or postcode, with postcode suggestions from Postcodes.io.
- Table booking by restaurant, number of guests, date and time.
- Booking confirmation emails sent through SendGrid using PHPMailer.
- Newsletter sign-up restricted to Gmail, Outlook and Hotmail addresses.
- Menu with dietary filters and a downloadable lunch menu.
- Mobile-first layout built with Bootstrap.

## Technologies

| Area | Technology |
| --- | --- |
| Front end | HTML5, CSS, JavaScript, Bootstrap 5, Flatpickr |
| Back end | PHP, PHPMailer, SendGrid SMTP |
| External API | Postcodes.io |
| Hosting | Netlify (static files only) |
| Testing | Node.js built-in test runner |

## Getting Started

### Prerequisites

- PHP 8 or later, for the form handlers
- Node.js 18 or later, for the tests

PHP is installed on Ubuntu and Debian with:

```bash
sudo apt install php-cli
```

### Configuration

The booking email handler reads the SendGrid API key from `config/email_config.php` at the project root. This file is excluded from git and has the following format:

```php
<?php
define('SMTP_PASSWORD', 'sendgrid-api-key');
```

Without this file, the booking form returns an error message and no email is sent. The newsletter form does not depend on it.

### Running Locally

The following command starts the PHP built-in server with `public/` as the document root:

```bash
php -S localhost:8000 -t public
```

The site is served at `http://localhost:8000`.

## Running Tests

The tests have no dependencies. The following command runs all tests:

```bash
node --test tests/*.test.mjs
```

| Test file | Coverage |
| --- | --- |
| `site-structure.test.mjs` | Every local link, image, script, stylesheet and form action resolves inside `public/`; `netlify.toml` publishes `public/`; private files are not published; every script parses. |
| `location-search.test.mjs` | City and postcode lookup in `public/js/location-search.js`. |
| `php-handlers.test.mjs` | Responses of both PHP form handlers, served by the PHP built-in server. Skipped when PHP is not installed. The booking email test is skipped when `config/email_config.php` exists, because the request would send a real email. |

## Deployment

The repository is connected to Netlify, which deploys on every push. `netlify.toml` sets `public/` as the publish directory, so only the site files are served.

Netlify serves static files and does not run PHP. On the live site, the pages, menu and branch search work, while the booking email and newsletter forms work only in the local PHP setup.
