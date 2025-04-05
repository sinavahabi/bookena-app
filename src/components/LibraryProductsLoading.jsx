function LibraryProductsLoading() {
  return (
    <div className="bookshelf animate-pulse border-b-2 py-3 rounded-md flex items-center flex-wrap" >
      <div className=' h-9/12 w-40 m-3'>
        <div className='h-8 bg-slate-700 py-2 rounded-t-md'></div>
        <div className='bg-slate-700 h-32 my-1'></div>
        <div className='h-7 bg-slate-700 py-2 rounded-b-md'></div>
      </div>
      <div className=' h-9/12 w-40 m-3'>
        <div className='h-8 bg-slate-700 py-2 rounded-t-md'></div>
        <div className='bg-slate-700 h-32 my-1'></div>
        <div className='h-7 bg-slate-700 py-2 rounded-b-md'></div>
      </div>
    </div>
  );
}

export default LibraryProductsLoading;