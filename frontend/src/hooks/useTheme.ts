import { useSelector, useDispatch } from 'react-redux';
import { theme } from '../theme';

interface RootState {
  theme: 'light' | 'dark';
}

const useTheme = () => {
  const mode = useSelector((state: RootState) => state.theme);
  const dispatch = useDispatch();
  const toggleTheme = () => dispatch({ type: 'TOGGLE_THEME' });
  return { mode, toggleTheme, currentTheme: theme(mode) };
};

export default useTheme;