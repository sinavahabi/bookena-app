function ProductLoading() {
  return (
    <div className="product animate-pulse dark:shadow-lg dark:shadow-zinc-700 shadow-2xl shadow-zinc-400 rounded-lg min-h-max sm:min-h-400 md:min-h-500 lg:min-h-600 min-w-250 w-3/5 mx-auto" >
      <div className='h-10 bg-slate-700 py-2 rounded-t-lg'></div>
      <div className='bg-slate-700 h-40 my-1'></div>
      <div className="details p-2 flex flex-col space-y-3 ">
        <div className='rounded bg-slate-700 w-1/2 h-8'></div>
        <div className='rounded bg-slate-700 w-1/2 h-8'></div>
        <div className='rounded bg-slate-700 w-1/2 h-8'></div>
        <div className='rounded bg-slate-700 w-1/2 h-8'></div>
        <div className="flex justify-between items-center">
          <div className='rounded bg-slate-700 w-2/5 h-8'></div>
          <div className='rounded bg-slate-700 w-2/5 h-8'></div>
        </div>
      </div>
      <div className='h-20 mt-24 bg-slate-700 py-2 rounded-b-lg'></div>
    </div>
  );
}

export default ProductLoading;