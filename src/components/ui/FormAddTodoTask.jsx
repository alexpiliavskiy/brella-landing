import React from 'react';

export default function FormAddTodoTask({input, setInput, addTask}) {
    return (
        <form onSubmit={(e) => {
            e.preventDefault();
            addTask()
        }}
              className="mt-3 flex flex-col overflow-hidden rounded-md shadow-md sm:flex-row"
        >
            <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                type="text"
                placeholder="Put your text"
                className="w-full flex-1 bg-white px-5 py-4 font-body text-sm font-bold text-[#222] outline-none placeholder:font-normal placeholder:text-[#666]"
            />
            <button type='submit' className='cursor-pointer text-white bg-brand-green px-8 py-4 font-body text-[13px] font-bold transition-colors hover:bg-brand-dark duration-300'>
                Send
            </button>
        </form>
    );
};