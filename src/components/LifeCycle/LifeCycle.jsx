import React, { useState } from 'react'
import './LifeCycle.css'

export const LifeCycle = () => {
  const [value, setValue] = useState('')

  // Функция для обработки нажатия кнопок с цифрами и операторами
  const handleClick = (e) => {
    setValue(prev => prev + e.target.value)
  }

  // Очистка всего ввода
  const handleClear = () => {
    setValue('')
  }

  // Удаление последнего символа
  const handleDelete = () => {
    setValue(prev => prev.slice(0, -1))
  }

  // Вычисление результата
  const handleEqual = () => {
    try {
      // Используем eval, но осторожно (в реальных проектах лучше использовать библиотеки)
      const result = eval(value)
      setValue(String(result))
    } catch {
      setValue('Error')
    }
  }

  return (
    <div className="container">
      <div className="calculator">
        <form action="">
          <div className="display">
            <input type="text" value={value} readOnly />
          </div>
          <div>
            <input type="button" value="AC" onClick={handleClear} />
            <input type="button" value="DE" onClick={handleDelete} />
            <input type="button" value="." onClick={handleClick} />
            <input type="button" value="/" onClick={handleClick} />
          </div>
          <div>
            <input type="button" value="7" onClick={handleClick} />
            <input type="button" value="8" onClick={handleClick} />
            <input type="button" value="9" onClick={handleClick} />
            <input type="button" value="*" onClick={handleClick} />
          </div>
          <div>
            <input type="button" value="4" onClick={handleClick} />
            <input type="button" value="5" onClick={handleClick} />
            <input type="button" value="6" onClick={handleClick} />
            <input type="button" value="+" onClick={handleClick} />
          </div>
          <div>
            <input type="button" value="1" onClick={handleClick} />
            <input type="button" value="2" onClick={handleClick} />
            <input type="button" value="3" onClick={handleClick} />
            <input type="button" value="-" onClick={handleClick} />
          </div>
          <div>
            <input type="button" value="00" onClick={handleClick} />
            <input type="button" value="0" onClick={handleClick} />
            <input type="button" value="=" onClick={handleEqual} />
            <input type="button" value="%" onClick={handleClick} />
          </div>
        </form>
      </div>
    </div>
  )
}
