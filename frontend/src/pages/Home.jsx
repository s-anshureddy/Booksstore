import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Spinner from '../components/Spinner';
import { Link } from 'react-router-dom';
import { MdOutlineAddBox } from 'react-icons/md';
import BooksTable from '../components/home/BooksTable';
import BooksCard from '../components/home/BooksCard';

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showType, setShowType] = useState('table'); // 'table' or 'card'

  useEffect(() => {
    setLoading(true);
    axios.get("http://localhost:5555/books")
      .then((response) => {
        console.log(response.data);
        // Adjust depending on backend response shape
        setBooks(response.data.books || response.data);
        setError(null);
      })
      .catch((error) => {
        setError("Failed to fetch books.");
        console.error("Error fetching books:", error);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className='p-4'>
      <div className='flex justify-center items-center gap-x-4'>
        <button
          onClick={() => setShowType('table')}
          className={`px-4 py-2 rounded-lg ${showType === 'table' ? 'bg-sky-400 text-white' : 'bg-gray-200 text-gray-700'}`}
        >
          Table View
        </button>
        <button
          onClick={() => setShowType('card')}
          className={`px-4 py-2 rounded-lg ${showType === 'card' ? 'bg-sky-400 text-white' : 'bg-gray-200 text-gray-700'}`}
        >
          Card View
        </button>
      </div>

      <div className='flex justify-between items-center'>
        <h1 className='text-3xl my-8'>Book List</h1>
        <Link to="/books/create">
          <MdOutlineAddBox className='text-sky-800 text-4xl hover:text-black' />
        </Link>
      </div>

      {loading ? (
        <Spinner />
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : showType === 'table' ? (
        <BooksTable books={books} />
      ) : (
        <BooksCard books={books} />
      )}
    </div>
  );
};

export default Home;