/**
 * Smoke test: gender control fires onChange and exposes pressed state.
 */

import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { GenderSelection } from './GenderSelection';

describe('GenderSelection', () => {
  it('calls onChange when a gender button is clicked', () => {
    const onChange = vi.fn();
    render(<GenderSelection value="male" onChange={onChange} />);

    fireEvent.click(screen.getByRole('button', { name: 'Female' }));
    expect(onChange).toHaveBeenCalledWith('female');

    const maleBtn = screen.getByRole('button', { name: 'Male' });
    expect(maleBtn).toHaveAttribute('aria-pressed', 'true');
  });
});
