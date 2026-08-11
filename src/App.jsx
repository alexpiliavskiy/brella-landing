import { useState } from 'react'
import heroImage from './assets/hero.png'
import closeIcon from './assets/close.svg'
import { TASKS } from "./constants/tasks.js";
import { FEATURES } from "./constants/features.js";
import FormAddTodoTask from "./components/ui/FormAddTodoTask.jsx";

export default function App() {
  const [tasks, setTasks] = useState(() => TASKS);
  const [input, setInput] = useState('');

  const addTask = () => {
    const text = input.trim();
    if (!text) return

    setTasks((prev) => [...prev, {id: Date.now(), text }]);
    setInput('');
  };

  const removeTasks = (id) => {
    setTasks((prev) => prev.filter(task => task.id !== id));
  };

  return (
      <div className="relative w-full overflow-hidden bg-[#e8e4da]">
        <img
            src={heroImage}
            alt="Banner"
            className="absolute inset-0 h-full w-full object-cover"
        />

        <section
            className='relative z-10 mx-auto flex flex-col max-w-7xl gap-10 px-6 pb-24 pt-14 sm:px-10 lg:min-h-[720px] lg:flex-row lg:items-center lg:gap-8 lg:pb-32 lg:pt-0'>
          <div className='w-full max-w-xl lg:w-[46%]'>
            <h1 className="font-heading text-[28px] font-bold leading-tight text-brand-dark sm:text-[34px] lg:text-[36px] lg:leading-[46px]">
              Give your team peace of mind with supplemental health insurance from Brella.
            </h1>
            <p className='mt-8 font-body text-base font-bold text-brand-dark sm:mt-10'>I&apos;m wondering...</p>
            <FormAddTodoTask addTask={addTask} input={input} setInput={setInput}/>
          </div>

          <div className="w-full rounded-md bg-white py-7 shadow-xl lg:absolute lg:right-[8%] lg:top-[110px] lg:mx-0 lg:w-80">
            {tasks.length === 0 ? (
                <p className="text-gray-400 font-body font-bold text-sm px-6 py-3">Task not found!</p>
            ) : (
                tasks.map((task) => (
                    <div key={task.id} className='flex w-full items-center justify-between px-6 py-3'>
                      <p className='font-body text-base font-bold text-brand-dark'>{task.text}</p>
                      <button
                          type='button'
                          aria-label={`Delete task ${task.text}`}
                          onClick={() => removeTasks(task.id)}
                          className="flex size-6 items-center justify-center rounded transition-opacity hover:opacity-60 cursor-pointer"
                      >
                        <img src={closeIcon} alt="Delete task" className="w-4"/>
                      </button>
                    </div>
                ))
            )}
          </div>
        </section>

        <section className="relative z-10 mx-auto -mt-16 max-w-6xl px-4 pb-12 sm:px-8 lg:pb-0 lg:-mt-[90px]">
          <div className="grid gap-8 rounded-md bg-white p-8 shadow-xl sm:grid-cols-3 sm:gap-6">
            {FEATURES.map((feature) => (
                <div key={feature.title} className="flex items-start gap-3">
                  <img src={feature.icon} alt="Feature" className="w-auto shrink-0 h-[45px]"/>
                  <div>
                    <p className="text-base text-brand-dark font-body">{feature.title}</p>
                    <p className="mt-2 font-body text-sm text-brand-dark">{feature.description}</p>
                  </div>
                </div>
            ))}
          </div>
        </section>
      </div>
  );
}
