import { Link } from 'react-router-dom';
import { PiBookOpenTextThin } from 'react-icons/pi';
import { AiOutlineEdit } from 'react-icons/ai';
import { BsInfoCircle } from 'react-icons/bs';
import {  MdOutlineDelete } from 'react-icons/md';
import { BiUserCircle } from 'react-icons/bi';
import BookSingleCard from './BookSingleCard';

const BooksCard = ({ books }) => {
  return (
    <div className='grid sm:grid-cols-2 xl:grid-cols-4 lg:grid-cols-3 gap-4'>
      {books.map((book) => (
        <BookSingleCard key={book._id} book={book} />
      ))}
    </div>
   
  )
}

export default BooksCard