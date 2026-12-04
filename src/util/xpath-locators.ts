import type { Locator, Page } from '@playwright/test';

/** Build locators from XPath expressions relative to the document body. */
export function xpath(page: Page, expression: string): Locator {
  const relative = expression
    .split('|')
    .map((part) => {
      const branch = part.trim();
      if (branch.startsWith('.')) return branch;
      if (branch.startsWith('/')) return `.${branch}`;
      return `.//${branch}`;
    })
    .join(' | ');
  return page.locator('body').locator(`xpath=${relative}`);
}

function alternatives(pattern: RegExp): string[] {
  return pattern.source
    .split('|')
    .map((part) => part
      .replace(/\\s\*/g, ' ')
      .replace(/\.\*/g, ' ')
      .replace(/\\/g, '')
      .replace(/[\^$]/g, ' ')
      .replace(/[^a-z0-9]+/gi, ' ')
      .trim()
      .toLowerCase())
    .filter(Boolean);
}

function xpathLiteral(value: string): string {
  if (!value.includes("'")) return `'${value}'`;
  if (!value.includes('"')) return `"${value}"`;
  return `concat(${value.split("'").map((part) => `'${part}'`).join(", \"'\", ")})`;
}

function containsAny(expression: string, pattern: RegExp): string {
  const lower = `translate(normalize-space(${expression}), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz')`;
  return alternatives(pattern).map((part) => part.split(/\s+/)
    .map((word) => `contains(${lower}, ${xpathLiteral(word)})`)
    .join(' and ')).map((condition) => `(${condition})`).join(' or ') || 'false()';
}

export function byLabel(page: Page, pattern: RegExp): Locator {
  const label = `label[${containsAny('.', pattern)}]`;
  const labelText = containsAny('.', pattern);
  const textCaption = `*[self::label or self::div or self::span or self::p][${labelText} and not(.//*[${labelText}])]`;
  const controls = 'self::input or self::textarea or self::select';
  const captionControls = `${textCaption}//*[${controls}][1] | ${textCaption}/following-sibling::*[${controls}][1] | ${textCaption}/following-sibling::*[1][${controls}] | ${textCaption}/following-sibling::*[1]//*[${controls}][1] | ${textCaption}/following::*[${controls}][1]`;
  const aria = `*[(@aria-label or @placeholder) and (${containsAny('@aria-label', pattern)} or ${containsAny('@placeholder', pattern)})]`;
  return xpath(page, `${label}//input | ${label}//textarea | ${label}//select | ${label}/following::*[${controls}][1] | ${captionControls} | ${aria}`);
}

export function byButton(page: Page, pattern: RegExp): Locator {
  const matches = containsAny('.', pattern);
  const aria = containsAny('@aria-label', pattern);
  return xpath(page, `button[${matches} or ${aria}] | *[@role='button' and (${matches} or ${aria})] | input[(@type='button' or @type='submit') and (${matches} or ${aria})]`);
}

export function byLink(page: Page, pattern: RegExp): Locator {
  return xpath(page, `a[${containsAny('.', pattern)} or ${containsAny('@aria-label', pattern)}]`);
}

export function byOption(page: Page, pattern: RegExp): Locator {
  return xpath(page, `*[(@role='option' or self::option) and (${containsAny('.', pattern)})]`);
}

export function byText(page: Page, pattern: RegExp): Locator {
  return xpath(page, `*[${containsAny('.', pattern)}]`);
}
