import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import {render, screen} from '@testing-library/react';
import renderer from 'react-test-renderer';

describe('Addition', () => {
  it('knows that 2 and 2 make 4', () => {
    expect(2 + 2).toBe(4);
  });
});

describe('App component', () => {
    it("should render App component correctly", () => {
        render(<App />);
    });
    it("should find text element", () => {
        render(<App />);
        const textElement = screen.getByText('Register Form');
        expect(textElement).toBeInTheDocument();
    });
    it("should find input element", () => {
        render(<App />);
        const inputElement = screen.getByPlaceholderText('textbox');
        expect(inputElement).toBeInTheDocument();
    }); 
    it("should show error messages when all fields are not entered", () => {
        render(<App/>);
        const btnelement = screen.getByRole('button');
        userEvent.click(btnelement);
    });
    it('performs snapshot testing', () => {
        const tree = renderer.create(<App />).toJSON();
        expect(tree).toMatchSnapshot();
    });
});