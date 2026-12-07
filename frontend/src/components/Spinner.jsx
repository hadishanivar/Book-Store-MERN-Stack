const Spinner = () => {
  return (
    <div className='flex justify-center my-10'>
      <div
        className='animate-spin w-16 h-16 rounded-full border-4 border-sky-200 border-t-sky-600'
        role='status'
        aria-label='در حال بارگذاری'
      ></div>
    </div>
  );
};

export default Spinner;
