function ProductsLoading() {
  return (
    <div className="products animate-pulse hover:rotate-3 transition dark:shadow-lg dark:shadow-zinc-700 shadow-2xl shadow-zinc-400 rounded-lg h-9/12 min-w-250 w-3/5 mx-auto sm:w-full" >
      <div className='h-10 bg-slate-700 py-2 rounded-t-lg'></div>
      <div className='bg-slate-700 h-48 md:h-56 lg:h-68 mx-auto mt-2'></div>
      <div className="details p-2 flex flex-col space-y-3">
        <div className='rounded bg-slate-700 w-2/5 h-8'></div>
        <div className='rounded bg-slate-700 w-2/5 h-8'></div>
        <div className='rounded bg-slate-700 w-2/5 h-8'></div>
      </div>
      <div className="flex items-center justify-between m-2">
        <div className='rounded bg-slate-700 w-2/5 h-8'></div>
        <div className='rounded bg-slate-700 w-2/5 h-8'></div>
      </div>
      <div className="flex items-center justify-between m-2">
        <div className='rounded bg-slate-700 w-2/5 h-8'></div>
        <div className='rounded bg-slate-700 w-2/5 h-8'></div>
      </div>
    </div>
  );
}

export default ProductsLoading;