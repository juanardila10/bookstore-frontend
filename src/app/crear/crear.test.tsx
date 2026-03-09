import { render, screen, fireEvent } from '@testing-library/react';
import CrearPage from "@/app/crear/page";
import { useAuthors } from '@/context/AuthorContext';

jest.mock('@/context/AuthorContext');

describe('CrearPage', () => {
  const mockAddAuthor = jest.fn();

  beforeEach(() => {
    (useAuthors as jest.Mock).mockReturnValue({
      addAuthor: mockAddAuthor
    });

    jest.spyOn(window, 'alert').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('renders form inputs', () => {
    render(<CrearPage />);

    expect(screen.getByPlaceholderText('Name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Birth Date')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Description')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Image URL')).toBeInTheDocument();
    expect(screen.getByText('Add Author')).toBeDisabled();
  });

  test('shows error if name is too short', () => {
    render(<CrearPage />);

    fireEvent.change(screen.getByPlaceholderText('Name'), {
      target: { value: 'A' }
    });
    fireEvent.blur(screen.getByPlaceholderText('Name'));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Name must be between 3 and 100 characters.'
    );
    expect(screen.getByText('Add Author')).toBeDisabled();
  });

  test('shows error if description is too short', () => {
    render(<CrearPage />);

    fireEvent.change(screen.getByPlaceholderText('Name'), {
      target: { value: 'Ardila' }
    });

    fireEvent.change(screen.getByPlaceholderText('Description'), {
      target: { value: 'A' }
    });

   fireEvent.blur(screen.getByPlaceholderText('Description'));

    expect(screen.getByRole('alert')).toHaveTextContent(
      "Description must be between 10 and 200 characters."
    );
    expect(screen.getByText('Add Author')).toBeDisabled();
  });

  test('submits form successfully', () => {
    render(<CrearPage />);
    fireEvent.change(screen.getByPlaceholderText('Name'), {
      target: { value: '' }
    });
    fireEvent.change(screen.getByPlaceholderText('Name'), {
      target: { value: 'Gabriel Garcia Marquez' }
    });
    fireEvent.blur(screen.getByPlaceholderText('Name'));
    expect(screen.queryByRole('alert')).toBeNull();
    fireEvent.change(screen.getByPlaceholderText('Description'), {
      target: { value: 'Colombian novelist' }
    });
    fireEvent.blur(screen.getByPlaceholderText('Description'));
    expect(screen.queryByRole('alert')).toBeNull();

    fireEvent.change(screen.getByPlaceholderText('Image URL'), {
      target: { value: 'https://upload.wikimedia.org/wikipedia/en/0/03/Walter_White_S5B.png?_=20201021064948' }
    });

    
    expect(screen.getByText('Add Author')).toBeEnabled();
    fireEvent.click(screen.getByText('Add Author'));

    expect(mockAddAuthor).toHaveBeenCalledTimes(1);
    expect(window.alert).toHaveBeenCalledWith(
      'Author created successfully!'
    );
  });
});