import React, { useState, useEffect } from 'react'
import BackButton from '../components/BackButton';
import Spinner from '../components/Spinner';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { useSnackbar } from 'notistack';

const EditBook = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [publishyear, setPublishyear] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    const fetchBook = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`http://localhost:5555/books/${id}`);
        const { title, author, publishyear } = res.data;
        setTitle(title);
        setAuthor(author);
        setPublishyear(publishyear);
      } catch (err) {
        alert('Failed to fetch book');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, []);


const handleEditBook = () => {
  const data = {
    title,
    author,
    publishyear
  };
  setLoading(true);
  axios.put(`http://localhost:5555/books/${id}`, data)
    .then(res => {
      setLoading(false);
      enqueueSnackbar('Book updated successfully', { variant: 'success' });
      navigate('/');
    })
    .catch(err => {
      setLoading(false);
      //alert('Failed to save book');
      enqueueSnackbar('Failed to update book', { variant: 'error' });
      console.error(err);
    });
}

  return (
    <div className='p-4'>
      <BackButton />
      <h1 className='text-3xl my-4'>Edit Book</h1>
      {loading ? <Spinner /> : ''}
      <div className='flex flex-col border-2 border-sky-400 rounded-xl w-[600px] p-4 mx-auto'>
        <div className='my-4'>
          <lable className='text-xl mr-4 text-gray-500'>Title</lable>
          <input type='text' value={title} onChange={(e) => setTitle(e.target.value)} className='border-2 border-gray-500 px-4 py-2 w-full' />

        </div>
        <div className='my-4'>
          <lable className='text-xl mr-4 text-gray-500'>Author</lable>
          <input type='text' value={author} onChange={(e) => setAuthor(e.target.value)} className='border-2 border-gray-500 px-4 py-2 w-full' />
        </div>
        <div className='my-4'>
          <lable className='text-xl mr-4 text-gray-500'>Publish Year</lable>
          <input type='text' value={publishyear} onChange={(e) => setPublishyear(e.target.value)} className='border-2 border-gray-500 px-4 py-2 w-full' />
        </div>
        <button onClick={handleEditBook} className='bg-sky-400 text-white px-4 py-2 rounded-lg w-full'>Edit Book</button>
      </div>
    </div>
  )
}

export default EditBook