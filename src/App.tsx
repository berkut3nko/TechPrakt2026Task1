import React, { useState } from 'react';

// Визначаємо інтерфейс для структури одного завдання
interface Task {
  id: number;
  text: string;
  completed: boolean;
}

export default function App() {
  // Стан для списку завдань із типом масиву Task[]
  const [tasks, setTasks] = useState<Task[]>([]);
  // Стан для збереження тексту в полі вводу
  const [inputValue, setInputValue] = useState<string>('');

  // Функція для додавання нового завдання
  const handleAddTask = (): void => {
    if (inputValue.trim() === '') return;
    
    const newTask: Task = {
      id: Date.now(), // Унікальний ідентифікатор на основі часу
      text: inputValue.trim(),
      completed: false // Спочатку завдання не виконане
    };
    
    setTasks([...tasks, newTask]);
    setInputValue('');
  };

  // Додавання завдання при натисканні клавіші Enter
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter') {
      handleAddTask();
    }
  };

  // Функція для зміни статусу завдання (виконано/не виконано)
  const handleToggleTask = (taskId: number): void => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  // Функція для видалення завдання
  const handleDeleteTask = (taskId: number): void => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans text-slate-800">
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-100">
        <h1 className="text-3xl font-bold mb-6 text-center text-indigo-600">
          Трекер завдань (TS)
        </h1>
        
        {/* Поле вводу та кнопка додавання */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={inputValue}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Введіть нове завдання..."
            className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm"
          />
          <button
            onClick={handleAddTask}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Додати
          </button>
        </div>

        {/* Список завдань */}
        {tasks.length === 0 ? (
          <p className="text-center text-slate-400 italic mt-4">Список завдань порожній</p>
        ) : (
          <ul className="space-y-3">
            {tasks.map(task => (
              <li 
                key={task.id} 
                className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                  task.completed 
                    ? 'bg-slate-50 border-slate-200 opacity-75' 
                    : 'bg-white border-slate-200 hover:border-indigo-300 shadow-sm'
                }`}
              >
                {/* Клікнувши по тексту або чекбоксу, завдання маркується виконаним */}
                <div 
                  className="flex items-center gap-3 flex-1 cursor-pointer"
                  onClick={() => handleToggleTask(task.id)}
                >
                  <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                    task.completed ? 'bg-indigo-500 border-indigo-500' : 'border-slate-400'
                  }`}>
                    {task.completed && <span className="text-white text-xs">✓</span>}
                  </div>
                  <span className={`flex-1 transition-all ${
                    task.completed ? 'line-through text-slate-400' : 'text-slate-700 font-medium'
                  }`}>
                    {task.text}
                  </span>
                </div>
                
                {/* Кнопка видалення завдання */}
                <button
                  onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                    e.stopPropagation(); // Запобігаємо спрацьовуванню кліку на перемикання статусу
                    handleDeleteTask(task.id);
                  }}
                  className="ml-3 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors focus:outline-none"
                  title="Видалити"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    <line x1="10" y1="11" x2="10" y2="17"></line>
                    <line x1="14" y1="11" x2="14" y2="17"></line>
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}