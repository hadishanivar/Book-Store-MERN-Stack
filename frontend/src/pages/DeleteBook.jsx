import { API_BASE } from '../config';
import { useState } from 'react';
import BackButton from '../components/BackButton';
import Spinner from '../components/Spinner';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { useSnackbar } from 'notistack';

const DeleteBook = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  const { enqueueSnackbar } = useSnackbar();

  const handleDeleteBook = () => {
    setLoading(true);
    axios
      .delete(`${API_BASE}/books/${id}`)
      .then(() => {
        setLoading(false);
        enqueueSnackbar('کتاب با موفقیت حذف شد', { variant: 'success' });
        navigate('/');
      })
      .catch((error) => {
        setLoading(false);
        enqueueSnackbar('خطا در حذف کتاب', { variant: 'error' });
        console.log(error);
      });
  };

  return (
    <div className='p-4 max-w-3xl mx-auto'>
      <BackButton />
      <h1 className='text-3xl font-bold my-4'>حذف کتاب</h1>
      {loading ? <Spinner /> : ''}

      <div className='flex flex-col items-center border-2 border-red-300 rounded-xl w-full p-8 mx-auto bg-white'>
        <h3 className='text-2xl text-center'>
          آیا مطمئن هستید که می‌خواهید این کتاب را حذف کنید؟
        </h3>
        <p className='text-gray-500 text-sm mt-2'>
          این عمل قابل بازگشت نیست.
        </p>

        <div className='flex flex-col sm:flex-row gap-4 w-full mt-8'>
          <button
            className='p-4 bg-red-600 hover:bg-red-700 text-white rounded-lg w-full transition disabled:opacity-60'
            onClick={handleDeleteBook}
            disabled={loading}
          >
            بله، حذف کن
          </button>
          <button
            className='p-4 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg w-full transition'
            onClick={() => navigate('/')}
          >
            انصراف
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteBook;
