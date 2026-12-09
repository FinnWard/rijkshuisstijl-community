import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';
import { Accordion, AccordionProvider, AccordionSection } from './Accordion';

describe('Accordion', () => {
  it('renders a visible element', () => {
    const { container } = render(<Accordion />);

    const accordion = container.querySelector(':only-child');

    expect(accordion).toBeInTheDocument();
    expect(accordion).toBeVisible();
  });
});

describe('AccordionProvider', () => {
  it('renders a visible element', () => {
    const exampleBody =
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore\n      magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo\n      consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla\n      pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est\n      laborum.';

    const { container } = render(
      <AccordionProvider
        sections={[
          {
            body: exampleBody,
            label: 'Van welke organisaties kan ik berichten digitaal ontvangen?',
          },
          {
            body: exampleBody,
            label: 'Wie heeft toegang tot mijn gegevens in MijnOverheid?',
          },
          {
            body: exampleBody,
            label: 'Ik wil mijn account opzeggen. Kan dat?',
          },
        ]}
      />,
    );

    const accordionProvider = container.querySelector(':only-child');

    expect(accordionProvider).toBeInTheDocument();
    expect(accordionProvider).toBeVisible();
  });
});

afterEach(() => cleanup());

describe('Accordion class names', () => {
  it('renders the rhc class name and keeps the Utrecht class name', () => {
    const { container } = render(<Accordion className="custom" />);
    const accordion = container.querySelector(':only-child');
    expect(accordion).toHaveClass('rhc-accordion');
    expect(accordion).toHaveClass('utrecht-accordion');
    expect(accordion).toHaveClass('custom');
  });

  it('renders the rhc class name on AccordionSection', () => {
    const { container } = render(<AccordionSection body="Body" className="custom" label="Label" />);
    const section = container.querySelector(':only-child');
    expect(section).toHaveClass('rhc-accordion__section');
    expect(section).toHaveClass('utrecht-accordion__section');
    expect(section).toHaveClass('custom');
  });

  it('renders the rhc class names in AccordionProvider', () => {
    const { container } = render(<AccordionProvider sections={[{ body: 'Body', label: 'Label' }]} />);
    expect(container.querySelector(':only-child')).toHaveClass('rhc-accordion');
    expect(container.querySelector('.utrecht-accordion__section')).toHaveClass('rhc-accordion__section');
  });
});

describe('AccordionProvider behaviour', () => {
  const sections = [
    { body: 'Body 1', label: 'Label 1' },
    { body: 'Body 2', label: 'Label 2' },
    { body: 'Body 3', label: 'Label 3' },
  ];

  it('expands and collapses a section when its button is clicked', () => {
    render(<AccordionProvider sections={sections} />);
    const button = screen.getByRole('button', { name: 'Label 1' });
    expect(button).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Body 1')).toBeVisible();
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  it('moves the focus between the sections with the keyboard', () => {
    render(<AccordionProvider sections={sections} />);
    const [first, second, third] = screen.getAllByRole('button');
    act(() => first.focus());
    fireEvent.keyDown(first, { code: 'ArrowDown' });
    expect(second).toHaveFocus();
    fireEvent.keyDown(second, { code: 'ArrowUp' });
    expect(first).toHaveFocus();
    fireEvent.keyDown(first, { code: 'End' });
    expect(third).toHaveFocus();
    fireEvent.keyDown(third, { code: 'Home' });
    expect(first).toHaveFocus();
  });
});
