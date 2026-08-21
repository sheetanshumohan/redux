import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import TodoTextInput from './TodoTextInput';

const setup = (propOverrides = {}) => {
  const props = {
    onSave: jest.fn(),
    text: 'Use Redux',
    placeholder: 'What needs to be done?',
    editing: false,
    newTodo: false,
    ...propOverrides,
  };

  const utils = render(<TodoTextInput {...props} />);
  const input = utils.getByPlaceholderText(props.placeholder);

  return {
    input,
    props,
    ...utils,
  };
};

describe('components', () => {
  describe('TodoTextInput', () => {
    it('should render correctly', () => {
      const { input } = setup();
      expect(input).toHaveAttribute('placeholder', 'What needs to be done?');
      expect(input).toHaveValue('Use Redux');
      expect(input).not.toHaveClass('edit');
      expect(input).not.toHaveClass('new-todo');
    });

    it('should render correctly when editing=true', () => {
      const { input } = setup({ editing: true });
      expect(input).toHaveClass('edit');
    });

    it('should render correctly when newTodo=true', () => {
      const { input } = setup({ newTodo: true });
      expect(input).toHaveClass('new-todo');
    });

    it('should update value on change', () => {
      const { input } = setup();
      fireEvent.change(input, { target: { value: 'Use Radox' } });
      expect(input).toHaveValue('Use Radox');
    });

    it('should call onSave on return key press', () => {
      const { input, props } = setup();
      fireEvent.keyDown(input, { key: 'Enter', code: 'Enter', charCode: 13 });
      expect(props.onSave).toHaveBeenCalledWith('Use Redux');
    });

    it('should reset state on return key press if newTodo', () => {
      const { input } = setup({ newTodo: true });
      fireEvent.keyDown(input, { key: 'Enter', code: 'Enter', charCode: 13 });
      expect(input).toHaveValue('');
    });

    it('should call onSave on blur', () => {
      const { input, props } = setup();
      fireEvent.blur(input, { target: { value: 'Use Redux' } });
      expect(props.onSave).toHaveBeenCalledWith('Use Redux');
    });

    it('shouldnt call onSave on blur if newTodo', () => {
      const { input, props } = setup({ newTodo: true });
      fireEvent.blur(input, { target: { value: 'Use Redux' } });
      expect(props.onSave).not.toHaveBeenCalled();
    });
  });
});