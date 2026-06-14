import React, { useState } from 'react'
import BackButton from '../components/BackButton';
import Spinner from '../components/Spinner';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { useSnackbar } from 'notistack';

const DeleteBook = () => {
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();


  const handleDeleteBook = () => {
    setLoading(true);
    axios.delete(`http://localhost:5555/books/${id}`)
      .then(() => {
        setLoading(false);
        enqueueSnackbar('Book deleted successfully', { variant: 'success' });

        navigate('/');
      })
      .catch(err => {
        setLoading(false);
        enqueueSnackbar('Failed to delete book', { variant: 'error' });
        console.error(err);
      });
  };

  return (
    <div className='p-4'>
      <BackButton />
      <h1 className='text-3xl my-4'>Delete Book</h1>
      <p className='text-xl my-4'>Are you sure you want to delete this book?</p>
      <button onClick={handleDeleteBook} className='bg-red-500 text-white px-4 py-2 rounded-lg w-full'>Delete Book</button>
    </div>
  )
}

export default DeleteBook