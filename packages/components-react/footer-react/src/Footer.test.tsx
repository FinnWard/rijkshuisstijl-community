import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Footer, Tagline } from '.';

describe('Tagline', () => {
  it('renders without a className', () => {
    const { container } = render(<Tagline>Ingang naar informatie</Tagline>);

    expect(screen.getByText('Ingang naar informatie')).toBeInTheDocument();
    expect(container.firstChild).toHaveClass('rhc-page-footer__tagline');
  });

  it('combines a custom className with the base class', () => {
    const { container } = render(<Tagline className="custom-class">Tagline</Tagline>);

    expect(container.firstChild).toHaveClass('rhc-page-footer__tagline', 'custom-class');
  });

  it('applies the compact class when compact is set', () => {
    const { container } = render(<Tagline compact>Tagline</Tagline>);

    expect(container.firstChild).toHaveClass('rhc-page-footer--compact__tagline');
  });
});

describe('Footer', () => {
  it('renders a contentinfo landmark', () => {
    render(<Footer secondary="Privacy" />);

    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('is compact without primary content', () => {
    render(<Footer secondary="Privacy" />);

    expect(screen.getByRole('contentinfo')).toHaveClass('rhc-page-footer--compact');
    expect(screen.queryByRole('separator')).not.toBeInTheDocument();
  });

  it('renders primary and secondary content with a separator', () => {
    render(<Footer primary="Contact" secondary="Privacy" />);

    const footer = screen.getByRole('contentinfo');
    expect(footer).not.toHaveClass('rhc-page-footer--compact');
    expect(screen.getByText('Contact')).toHaveClass('rhc-page-footer__primary');
    expect(screen.getByText('Privacy')).toHaveClass('rhc-page-footer__secondary');
    expect(footer.querySelector('hr')).toBeInTheDocument();
  });
});

afterEach(() => cleanup());
