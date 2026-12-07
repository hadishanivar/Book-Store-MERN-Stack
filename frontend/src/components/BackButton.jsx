import { Link } from 'react-router-dom';
import { BsArrowRight } from 'react-icons/bs';

const BackButton = ({ destination = '/' }) => {
  return (
    <div className='flex'>
      <Link
        to={destination}
        title='بازگشت'
        className='bg-sky-800 hover:bg-sky-900 text-white px-4 py-2 rounded-lg w-fit transition'
      >
        <BsArrowRight className='text-2xl' />
      </Link>
    </div>
  );
};

export default BackButton;
