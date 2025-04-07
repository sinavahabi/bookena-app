import { useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { decryption, encryption } from '../token/security';
import { secretKeys } from '../conf/token';
import { toast } from 'react-toastify';
import BedtimeRoundedIcon from '@mui/icons-material/BedtimeRounded';
import WbSunnyRoundedIcon from '@mui/icons-material/WbSunnyRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';

function SearchBar() {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [darkMode, setDarkMode] = useState(undefined);
  const [term, setTerm] = useState('');

  const toggleThemeMode = () => {
    setDarkMode(prevState => !prevState);
  };

  useEffect(() => {
    const bookshopApp = document.querySelector('.bookshop-app');

    if (darkMode) {
      bookshopApp.classList.add('dark');
      encryption(secretKeys.darkMode, 'dm', 'true');
    } else if (darkMode === false) {
      bookshopApp.classList.remove('dark');
      encryption(secretKeys.darkMode, 'dm', 'false');
    } else {
      setDarkMode(decryption(secretKeys.darkMode, 'dm') === 'true');
    }
  }, [darkMode]);

  // Create a function to handle the search process
  const handleSearch = (event) => {
    event.preventDefault();

    if (term) {
      navigate(`/search?q=${term}`);
      setTerm('');
    } else {
      toast.warn('ابتدا عنوان جستجوی خود را وارد کنید', { position: 'bottom-left', autoClose: 2000, className: 'sahel' });
    }
  };

  return (
    <section className='flex justify-center items-center'>
      <button type="button" className='flex ml-3' onClick={toggleThemeMode}>
        {darkMode
          ? (
            <BedtimeRoundedIcon className='dark:text-white' />
          ) : (
            <WbSunnyRoundedIcon className='dark:text-white' />
          )}
      </button>
      <form className='relative' onSubmit={handleSearch}>
        <div className='search-form flex justify-around items-center'>
          <input
            type='search'
            name='search'
            id='search'
            autoComplete='true'
            ref={inputRef}
            value={term}
            onChange={() => setTerm(inputRef.current?.value)}
            placeholder='جستجوی کتاب'
            className='small py-1 px-1 ml-1 input'
          />
          <button type='submit' className='btn btn-dark py-1 ml-1 border-2 border-slate-700 hover:bg-slate-500 hover:border-slate-500 focus:ring-0 focus:ring-offset-0'>
            <SearchRoundedIcon />
          </button>
        </div>
      </form>
    </section>
  );
}

export default SearchBar;
