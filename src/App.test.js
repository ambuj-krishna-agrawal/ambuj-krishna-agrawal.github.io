import { render, screen } from "@testing-library/react";
import App from "./App";

beforeAll(() => {
	window.matchMedia = () => ({
		matches: true,
		addListener: () => {},
		removeListener: () => {},
		addEventListener: () => {},
		removeEventListener: () => {},
	});
	window.scrollTo = () => {};
});

test("renders the homepage greeting", () => {
	render(<App />);
	expect(screen.getByRole("heading", { name: /hi, i'm ambuj/i })).toBeInTheDocument();
});
